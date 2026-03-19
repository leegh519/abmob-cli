import { client } from './client.js';

export const reports = {
  async generateNetworkReport(parent: string, spec: any) {
    const admob = await client.getAdMob();
    const res = await admob.accounts.networkReport.generate({
      parent,
      requestBody: { reportSpec: spec }
    });
    return res.data;
  },

  async generateMediationReport(parent: string, spec: any) {
    const admob = await client.getAdMob();
    const res = await admob.accounts.mediationReport.generate({
      parent,
      requestBody: { reportSpec: spec }
    });
    return res.data;
  }
};
