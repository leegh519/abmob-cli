import Conf from 'conf';
import path from 'path';
import os from 'os';

export interface Credentials {
  clientId: string;
  clientSecret: string;
}

export interface Token {
  access_token?: string | null;
  refresh_token?: string | null;
  scope?: string | null;
  token_type?: string | null;
  expiry_date?: number | null;
}

const config = new Conf({
  projectName: 'admob-cli',
  cwd: path.join(os.homedir(), '.admob-cli')
});

export const tokenStore = {
  saveCredentials(creds: Credentials) {
    config.set('credentials', creds);
  },

  getCredentials(): Credentials | undefined {
    return config.get('credentials') as Credentials | undefined;
  },

  saveToken(token: Token) {
    config.set('token', token);
  },

  getToken(): Token | undefined {
    return config.get('token') as Token | undefined;
  },

  clear() {
    config.clear();
  }
};
