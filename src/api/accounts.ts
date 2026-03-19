import { client } from './client.js';

export const accounts = {
  async list() {
    const admob = await client.getAdMob();
    const res = await admob.accounts.list();
    return res.data.account || [];
  },

  async get(name: string) {
    const admob = await client.getAdMob();
    const res = await admob.accounts.get({ name });
    return res.data;
  }
};
