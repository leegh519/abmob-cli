import { Command } from 'commander';
import { reports } from '../api/reports.js';
import chalk from 'chalk';

export function registerReportCommands(program: Command) {
  const reportCmd = program.command('report').description('Generate AdMob revenue reports');

  reportCmd
    .command('network <parent>')
    .description('Generate a network report (e.g., accounts/pub-123...)')
    .requiredOption('--start-date <date>', 'Start date (YYYY-MM-DD)')
    .requiredOption('--end-date <date>', 'End date (YYYY-MM-DD)')
    .option('--json', 'Output in JSON format (default)')
    .option('--dimensions <list>', 'Comma-separated list of dimensions (e.g., DATE,APP)')
    .option('--metrics <list>', 'Comma-separated list of metrics (e.g., ESTIMATED_EARNINGS)')
    .action(async (parent, options) => {
      try {
        const spec = {
          dateRange: {
            startDate: parseDate(options.startDate),
            endDate: parseDate(options.endDate)
          },
          metrics: options.metrics ? options.metrics.split(',').map((s: string) => s.trim()) : ['AD_REQUESTS', 'MATCHED_REQUESTS', 'CLICKS', 'IMPRESSIONS', 'ESTIMATED_EARNINGS'],
          dimensions: options.dimensions ? options.dimensions.split(',').map((s: string) => s.trim()) : ['DATE']
        };

        const result = await reports.generateNetworkReport(parent, spec);
        console.log(JSON.stringify(result, null, 2));
        
        console.log(chalk.cyan('\n💡 Tip: For tracking actual revenue, we recommend using the mediation report:'));
        console.log(chalk.yellow(`   admob report mediation ${parent} --start-date ${options.startDate} --end-date ${options.endDate}`));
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
    .option('--dimensions <list>', 'Comma-separated list of dimensions (e.g., MONTH,AD_SOURCE)')
    .option('--metrics <list>', 'Comma-separated list of metrics (e.g., ESTIMATED_EARNINGS)')
    .action(async (parent, options) => {
      try {
        const spec = {
          dateRange: {
            startDate: parseDate(options.startDate),
            endDate: parseDate(options.endDate)
          },
          metrics: options.metrics ? options.metrics.split(',').map((s: string) => s.trim()) : ['AD_REQUESTS', 'MATCHED_REQUESTS', 'CLICKS', 'IMPRESSIONS', 'ESTIMATED_EARNINGS'],
          dimensions: options.dimensions ? options.dimensions.split(',').map((s: string) => s.trim()) : ['DATE', 'MEDIATION_GROUP']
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
