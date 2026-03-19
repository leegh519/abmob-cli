import { Command } from 'commander';
import { mediation } from '../api/mediation.js';
import Table from 'cli-table3';
import chalk from 'chalk';

export function registerMediationCommands(program: Command) {
  const mediationCmd = program.command('mediation').description('Manage AdMob mediation groups');

  mediationCmd
    .command('list <parent>')
    .description('List mediation groups for an account (e.g., accounts/pub-123)')
    .option('--table', 'Output in table format')
    .option('--json', 'Output in JSON format (default)')
    .action(async (parent, options) => {
      try {
        const list = await mediation.listGroups(parent);
        if (options.table) {
          const table = new Table({
            head: [chalk.cyan('ID'), chalk.cyan('Name'), chalk.cyan('State')]
          });

          list.forEach((group: any) => {
            table.push([group.mediationGroupId, group.displayName, group.state]);
          });

          console.log(table.toString());
          return;
        }

        console.log(JSON.stringify(list, null, 2));
      } catch (error: any) {
        console.error(chalk.red(`Failed to list mediation groups: ${error.message}`));
      }
    });
}
