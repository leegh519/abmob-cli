import { google } from 'googleapis';
import { OAuth2Client } from 'google-auth-library';
import http from 'http';
import url from 'url';
import open from 'open';
import { tokenStore, Credentials, Token } from './token-store.js';
import chalk from 'chalk';
import ora from 'ora';

const SCOPES = ['https://www.googleapis.com/auth/admob.readonly', 'https://www.googleapis.com/auth/admob.report'];
const PORT = 3000;
const REDIRECT_URI = `http://localhost:${PORT}/oauth2callback`;

export class AdMobAuth {
  private oauth2Client: OAuth2Client | null = null;

  async getClient(): Promise<OAuth2Client> {
    if (this.oauth2Client) return this.oauth2Client;

    const creds = tokenStore.getCredentials();
    if (!creds) {
      throw new Error('No credentials found. Please run "admob auth setup" first.');
    }

    this.oauth2Client = new google.auth.OAuth2(
      creds.clientId,
      creds.clientSecret,
      REDIRECT_URI
    );

    const token = tokenStore.getToken();
    if (token) {
      this.oauth2Client.setCredentials(token as any);
    }

    this.oauth2Client.on('tokens', (tokens) => {
      if (tokens.refresh_token) {
        tokenStore.saveToken(tokens as any);
      }
    });

    return this.oauth2Client;
  }

  async login(noBrowser = false): Promise<void> {
    const creds = tokenStore.getCredentials();
    if (!creds) {
      throw new Error('No credentials found. Please run "admob auth setup" first.');
    }

    const client = await this.getClient();
    const authorizeUrl = client.generateAuthUrl({
      access_type: 'offline',
      scope: SCOPES,
      prompt: 'consent'
    });

    if (noBrowser) {
      console.log(chalk.yellow('\nHeading browserless? Copy this URL to your browser for authentication:'));
      console.log(chalk.cyan(authorizeUrl));
      return;
    }

    const spinner = ora('Opening browser for authentication...').start();
    
    return new Promise((resolve, reject) => {
      const server = http.createServer(async (req, res) => {
        try {
          const urlObj = new url.URL(req.url!, `http://localhost:${PORT}`);
          if (urlObj.pathname === '/oauth2callback') {
            const code = urlObj.searchParams.get('code');
            
            if (code) {
              res.writeHead(200, { 'Content-Type': 'text/html' });
              res.end('<h1>Authentication Successful!</h1><p>You can close this tab and return to the terminal.</p>');
              
              const { tokens } = await client.getToken(code);
              client.setCredentials(tokens);
              tokenStore.saveToken(tokens as any);
              
              spinner.succeed(chalk.green('Login successful!'));
              server.close();
              // server.close() waits for keep-alive connections which may never drop.
              // Use setImmediate to exit after current I/O events complete.
              setImmediate(() => process.exit(0));
            } else {
              res.writeHead(400);
              res.end('Authentication failed: No code found.');
              reject(new Error('No authorization code found in callback.'));
            }
          }
        } catch (e) {
          spinner.fail(chalk.red('Login failed during callback processing'));
          res.writeHead(500);
          res.end('Internal Server Error');
          reject(e);
        }
      }).listen(PORT, () => {
        // @ts-ignore
        server.unref(); // Allow the process to exit even if the server is still "listening"

        open(authorizeUrl).catch(() => {
          spinner.warn('Could not open browser. Please visit the URL below manually:');
          console.log(chalk.cyan(authorizeUrl));
        });
      });
    });
  }

  async loginWithCode(code: string): Promise<void> {
    const client = await this.getClient();
    const { tokens } = await client.getToken(code);
    client.setCredentials(tokens);
    tokenStore.saveToken(tokens as any);
    console.log(chalk.green('인증 코드로 로그인 성공!'));
  }
}

export const auth = new AdMobAuth();
