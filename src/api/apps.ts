import { client } from './client.js';

export const apps = {
  async list(parent: string) {
    const admob = await client.getAdMobBeta();
    const res = await admob.accounts.apps.list({ parent });
    return res.data.apps || [];
  },

  async create(parent: string, platform: string, displayName: string) {
    const admob = await client.getAdMobBeta();
    const res = await admob.accounts.apps.create({
      parent,
      requestBody: {
        platform,
        manualAppInfo: { displayName }
      }
    });
    return res.data;
  }
};
