import { google } from 'googleapis';
import { OAuth2Client } from 'google-auth-library';
import http from 'http';
import url from 'url';
import open from 'open';
import * as readline from 'readline';
import { tokenStore } from './token-store.js';
import chalk from 'chalk';
import ora from 'ora';

const SCOPES = ['https://www.googleapis.com/auth/admob.readonly', 'https://www.googleapis.com/auth/admob.report'];
const PORT = 3000;
const REDIRECT_URI = `http://localhost:${PORT}/oauth2callback`;
const OOB_REDIRECT_URI = 'urn:ietf:wg:oauth:2.0:oob';

export class AdMobAuth {
  private oauth2Client: OAuth2Client | null = null;

  async getClient(headless = false): Promise<OAuth2Client> {
    if (this.oauth2Client) return this.oauth2Client;

    const creds = tokenStore.getCredentials();
    if (!creds) {
      throw new Error('No credentials found. Please run "admob auth setup" first.');
    }

    const redirectUri = REDIRECT_URI;

    this.oauth2Client = new google.auth.OAuth2(
      creds.clientId,
      creds.clientSecret,
      redirectUri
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

  async login(headless = false): Promise<void> {
    const creds = tokenStore.getCredentials();
    if (!creds) {
      throw new Error('No credentials found. Please run "admob auth setup" first.');
    }

    if (headless) {
      // Headless mode: print URL and prompt for auth code
      const client = await this.getClient(true);
      const authorizeUrl = client.generateAuthUrl({
        access_type: 'offline',
        scope: SCOPES,
        prompt: 'consent'
      });

      console.log(chalk.bold('\n[Headless Authentication]'));
      console.log('Open the following URL in your browser and complete the login:');
      console.log(chalk.cyan('\n' + authorizeUrl + '\n'));

      const code = await this.promptForCode();
      const { tokens } = await client.getToken(code);
      client.setCredentials(tokens);
      tokenStore.saveToken(tokens as any);
      console.log(chalk.green('\nLogin successful!'));
      process.exit(0);
    }

    // Browser mode: start local callback server
    const client = await this.getClient(false);
    const authorizeUrl = client.generateAuthUrl({
      access_type: 'offline',
      scope: SCOPES,
      prompt: 'consent'
    });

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
          spinner.fail(chalk.red('Login failed during callback processing.'));
          res.writeHead(500);
          res.end('Internal Server Error');
          reject(e);
        }
      }).listen(PORT, () => {
        // @ts-ignore
        server.unref();

        open(authorizeUrl).catch(() => {
          spinner.warn('Could not open browser automatically.');
          spinner.stop();
          console.log('Please open the following URL manually:');
          console.log(chalk.cyan(authorizeUrl));
        });
      });
    });
  }

  private promptForCode(): Promise<string> {
    return new Promise((resolve) => {
      const rl = readline.createInterface({
        input: process.stdin,
        output: process.stdout
      });
      rl.question(chalk.yellow('Enter the authorization code (or the full redirect URL) from your browser: '), (input) => {
        rl.close();
        let code = input.trim();
        
        // If the user pastes the full URL (e.g., http://localhost:3000/?code=...)
        if (code.startsWith('http')) {
          try {
            const urlObj = new url.URL(code);
            const extractedCode = urlObj.searchParams.get('code');
            if (extractedCode) {
              code = extractedCode;
              console.log(chalk.gray(`Extracted code from URL: ${code.substring(0, 10)}...`));
            }
          } catch (e) {
            // Not a valid URL, treat as direct code
          }
        }
        
        resolve(code);
      });
    });
  }
}

export const auth = new AdMobAuth();
