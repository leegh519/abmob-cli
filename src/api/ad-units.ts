import { client } from './client.js';

export const adUnits = {
  async list(parent: string) {
    const admob = await client.getAdMobBeta();
    const res = await (admob as any).accounts.adUnits.list({ parent });
    return res.data.adUnits || [];
  },

  async create(parent: string, adFormat: string, displayName: string) {
    const admob = await client.getAdMobBeta();
    const res = await (admob as any).accounts.adUnits.create({
      parent,
      requestBody: {
        adFormat,
        displayName
      }
    });
    return res.data;
  }
};
