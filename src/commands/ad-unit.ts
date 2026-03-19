import { Command } from 'commander';
import { adUnits } from '../api/ad-units.js';
import Table from 'cli-table3';
import chalk from 'chalk';

export function registerAdUnitCommands(program: Command) {
  const adUnitCmd = program.command('ad-unit').description('AdMob Ad Units management');

  adUnitCmd
    .command('list <parent>')
    .description('List ad units for an account/app (e.g., accounts/pub-123/apps/456)')
    .option('--table', 'Output in table format')
    .option('--json', 'Output in JSON format (default)')
    .action(async (parent, options) => {
      try {
        const list = await adUnits.list(parent);
        if (options.table) {
          const table = new Table({
            head: [chalk.cyan('Ad Unit ID'), chalk.cyan('Name'), chalk.cyan('Type')]
          });

          list.forEach((unit: any) => {
            table.push([unit.adUnitId, unit.displayName, unit.adFormat]);
          });

          console.log(table.toString());
          return;
        }

        console.log(JSON.stringify(list, null, 2));
      } catch (error: any) {
        console.error(chalk.red(`Failed to list ad units: ${error.message}`));
      }
    });

  adUnitCmd
    .command('create <parent>')
    .description('Create a new ad unit for an app (e.g., accounts/pub-123/apps/456)')
    .requiredOption('--format <format>', 'Ad format (BANNER, INTERSTITIAL, REWARDED, etc.)')
    .requiredOption('--name <name>', 'Ad unit display name')
    .action(async (parent, options) => {
      try {
        const newUnit = await adUnits.create(parent, options.format.toUpperCase(), options.name);
        console.log(JSON.stringify(newUnit, null, 2));
      } catch (error: any) {
        console.error(chalk.red(`Failed to create ad unit: ${error.message}`));
      }
    });
}
