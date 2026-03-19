#!/usr/bin/env node
import { Command } from 'commander';
import { registerAuthCommands } from './commands/auth.js';
import { registerAccountCommands } from './commands/account.js';
import { registerAppCommands } from './commands/app.js';
import { registerAdUnitCommands } from './commands/ad-unit.js';
import { registerMediationCommands } from './commands/mediation.js';
import { registerReportCommands } from './commands/report.js';
import chalk from 'chalk';

const program = new Command();

program
  .name('admob')
  .description('Google AdMob API CLI Tool')
  .version('1.0.0');

// 명령어 등록
registerAuthCommands(program);
registerAccountCommands(program);
registerAppCommands(program);
registerAdUnitCommands(program);
registerMediationCommands(program);
registerReportCommands(program);

// 에러 핸들링
program.on('command:*', () => {
  console.error(chalk.red(`알 수 없는 명령어입니다: ${program.args.join(' ')}`));
  process.exit(1);
});

program.parse(process.argv);

if (!process.argv.slice(2).length) {
  program.outputHelp();
}
