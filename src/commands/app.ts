import { Command } from 'commander';
import { apps } from '../api/apps.js';
import Table from 'cli-table3';
import chalk from 'chalk';

export function registerAppCommands(program: Command) {
  const appCmd = program.command('app').description('Manage AdMob apps');

  appCmd
    .command('list <parent>')
    .description('List apps for an account (e.g., accounts/pub-123...)')
    .option('--table', 'Output in table format')
    .option('--json', 'Output in JSON format (default)')
    .action(async (parent, options) => {
      try {
        const list = await apps.list(parent);
        if (options.table) {
          const table = new Table({
            head: [chalk.cyan('App ID'), chalk.cyan('Name'), chalk.cyan('Platform')]
          });

          list.forEach((app: any) => {
            table.push([app.appId, app.name, app.platform]);
          });

          console.log(table.toString());
          return;
        }

        console.log(JSON.stringify(list, null, 2));
      } catch (error: any) {
        console.error(chalk.red(`Failed to list apps: ${error.message}`));
      }
    });

  appCmd
    .command('create <parent>')
    .description('Register a new app (e.g., accounts/pub-123...)')
    .requiredOption('--platform <platform>', 'App platform (ANDROID or IOS)')
    .requiredOption('--name <name>', 'App display name')
    .action(async (parent, options) => {
      try {
        const newApp = await apps.create(parent, options.platform.toUpperCase(), options.name);
        console.log(JSON.stringify(newApp, null, 2));
      } catch (error: any) {
        console.error(chalk.red(`Failed to register app: ${error.message}`));
      }
    });
}
