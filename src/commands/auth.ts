import { Command } from 'commander';
import { auth } from '../auth/oauth.js';
import { tokenStore } from '../auth/token-store.js';
import chalk from 'chalk';

// @ts-ignore
import inquirer from 'inquirer';

export function registerAuthCommands(program: Command) {
  const authCmd = program.command('auth').description('Authentication management');

  authCmd
    .command('setup')
    .description('Interactive setup for OAuth2 Client ID and Client Secret')
    .option('--client-id <id>', 'Google Cloud Client ID')
    .option('--client-secret <secret>', 'Google Cloud Client Secret')
    .action(async (options) => {
      let { clientId, clientSecret } = options;

      if (!clientId || !clientSecret) {
        const answers = await inquirer.prompt([
          {
            type: 'input',
            name: 'clientId',
            message: 'Enter your Google Cloud Client ID:',
            validate: (input: any) => input.length > 0 || 'Client ID is required'
          },
          {
            type: 'password',
            name: 'clientSecret',
            message: 'Enter your Google Cloud Client Secret:',
            mask: '*',
            validate: (input: any) => input.length > 0 || 'Client Secret is required'
          }
        ]);
        clientId = answers.clientId;
        clientSecret = answers.clientSecret;
      }

      tokenStore.saveCredentials({ clientId, clientSecret });
      console.log(chalk.green('\nCredentials saved successfully! Now run "admob auth login".'));
    });

  authCmd
    .command('login')
    .description('Google AdMob 계정 로그인')
    .option('--no-browser', '브라우저를 열지 않고 인증 코드를 직접 입력합니다')
    .action(async (options) => {
      try {
        await auth.login(options.noBrowser);
        process.exit(0);
      } catch (error: any) {
        console.error(chalk.red(`\nLogin failed: ${error.message}`));
        process.exit(1);
      }
    });

  authCmd
    .command('status')
    .description('현재 인증 상태 확인')
    .action(() => {
      const creds = tokenStore.getCredentials();
      const token = tokenStore.getToken();
      
      console.log(chalk.bold('\n[인증 상태]'));
      console.log(`- Credentials: ${creds ? chalk.green('설정됨') : chalk.red('설정 안 됨')}`);
      console.log(`- Token: ${token ? chalk.green('로그인됨') : chalk.red('로그인 안 됨')}`);
    });

  authCmd
    .command('logout')
    .description('저장된 토큰 및 설정 삭제')
    .action(() => {
      tokenStore.clear();
      console.log(chalk.yellow('모든 인증 정보가 삭제되었습니다.'));
    });
}
