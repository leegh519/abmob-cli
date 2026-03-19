import { google, admob_v1 } from 'googleapis';
import { auth } from '../auth/oauth.js';

export class AdMobClient {
  private admob: admob_v1.Admob | null = null;

  async getAdMob(): Promise<admob_v1.Admob> {
    if (this.admob) return this.admob;

    const authClient = await auth.getClient();
    this.admob = google.admob({
      version: 'v1',
      auth: authClient
    });

    return this.admob;
  }

  async getAdMobBeta(): Promise<any> {
    const authClient = await auth.getClient();
    return google.admob({
      version: 'v1beta',
      auth: authClient
    });
  }
}

export const client = new AdMobClient();
