import { Command } from 'commander';
import { reports } from '../api/reports.js';
import chalk from 'chalk';

export function registerReportCommands(program: Command) {
  const reportCmd = program.command('report').description('수익 리포트 조회');

  reportCmd
    .command('network <parent>')
    .description('네트워크 리포트 생성 (예: accounts/pub-123...)')
    .requiredOption('--start-date <date>', '시작 날짜 (YYYY-MM-DD)')
    .requiredOption('--end-date <date>', '종료 날짜 (YYYY-MM-DD)')
    .option('--json', 'JSON 형식으로 출력')
    .action(async (parent, options) => {
      try {
        const spec = {
          dateRange: {
            startDate: parseDate(options.startDate),
            endDate: parseDate(options.endDate)
          },
          metrics: ['AD_REQUESTS', 'MATCHED_REQUESTS', 'CLICKS', 'IMPRESSIONS', 'ESTIMATED_EARNINGS'],
          dimensions: ['DATE']
        };

        const result = await reports.generateNetworkReport(parent, spec);
        console.log(JSON.stringify(result, null, 2));
      } catch (error: any) {
        console.error(chalk.red(`Failed to generate network report: ${error.message}`));
      }
    });

  reportCmd
    .command('mediation <parent>')
    .description('Generate mediation report (e.g., accounts/pub-123...)')
    .requiredOption('--start-date <date>', 'Start date (YYYY-MM-DD)')
    .requiredOption('--end-date <date>', 'End date (YYYY-MM-DD)')
    .option('--json', 'Output in JSON format')
    .action(async (parent, options) => {
      try {
        const spec = {
          dateRange: {
            startDate: parseDate(options.startDate),
            endDate: parseDate(options.endDate)
          },
          metrics: ['AD_REQUESTS', 'MATCHED_REQUESTS', 'CLICKS', 'IMPRESSIONS', 'ESTIMATED_EARNINGS'],
          dimensions: ['DATE', 'MEDIATION_GROUP']
        };

        const result = await reports.generateMediationReport(parent, spec);
        console.log(JSON.stringify(result, null, 2));
      } catch (error: any) {
        console.error(chalk.red(`Failed to generate mediation report: ${error.message}`));
      }
    });
}

function parseDate(dateStr: string) {
  const [year, month, day] = dateStr.split('-').map(Number);
  return { year, month, day };
}
