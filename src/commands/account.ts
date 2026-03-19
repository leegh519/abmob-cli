import { Command } from 'commander';
import { accounts } from '../api/accounts.js';
import Table from 'cli-table3';
import chalk from 'chalk';

export function registerAccountCommands(program: Command) {
  const accountCmd = program.command('account').description('AdMob 계정 관리');

  accountCmd
    .command('list')
    .description('List AdMob publisher accounts')
    .option('--table', 'Output in table format')
    .option('--json', 'Output in JSON format (default)')
    .action(async (options) => {
      try {
        const list = await accounts.list();
        if (options.table) {
          const table = new Table({
            head: [chalk.cyan('Name'), chalk.cyan('Publisher ID'), chalk.cyan('Timezone'), chalk.cyan('Currency')]
          });

          list.forEach((acc: any) => {
            table.push([acc.name, acc.publisherId, acc.reportingTimezone, acc.currencyCode]);
          });

          console.log(table.toString());
          return;
        }

        console.log(JSON.stringify(list, null, 2));
      } catch (error: any) {
        console.error(chalk.red(`Failed to list accounts: ${error.message}`));
      }
    });

  accountCmd
    .command('get <name>')
    .description('계정 상세 정보 조회 (예: accounts/pub-123...)')
    .option('--json', 'JSON 형식으로 출력')
    .action(async (name, options) => {
      try {
        const data = await accounts.get(name);
        console.log(JSON.stringify(data, null, 2));
      } catch (error: any) {
        console.error(chalk.red(`계정 정보 조회 실패: ${error.message}`));
      }
    });
}
