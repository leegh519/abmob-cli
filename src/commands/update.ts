import { Command } from 'commander';
import { execSync } from 'child_process';
import chalk from 'chalk';
import ora from 'ora';

export function registerUpdateCommand(program: Command) {
  program
    .command('update')
    .description('Update admob-cli to the latest version')
    .action(() => {
      const spinner = ora('Checking for the latest version...').start();
      try {
        const latest = execSync('npm view admob-cli version', { encoding: 'utf-8' }).trim();
        const current = program.version();

        if (latest === current) {
          spinner.succeed(chalk.green(`Already up to date. (v${current})`));
          return;
        }

        spinner.text = `Updating from v${current} to v${latest}...`;
        execSync('npm install -g admob-cli@latest', { stdio: 'inherit' });
        spinner.succeed(chalk.green(`Successfully updated to v${latest}!`));
      } catch (error: any) {
        spinner.fail(chalk.red(`Update failed: ${error.message}`));
        process.exit(1);
      }
    });
}
