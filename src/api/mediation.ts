import { client } from './client.js';

export const mediation = {
  async listGroups(parent: string) {
    const admob = await client.getAdMobBeta();
    const res = await admob.accounts.mediationGroups.list({ parent });
    return res.data.mediationGroups || [];
  }
};
