import { Command } from 'commander';
import { auth } from '../auth/oauth.js';
import { tokenStore } from '../auth/token-store.js';
import chalk from 'chalk';

// @ts-ignore
import inquirer from 'inquirer';

export function registerAuthCommands(program: Command) {
  const authCmd = program.command('auth').description('Manage authentication');

  authCmd
    .command('setup')
    .description('Interactively set up OAuth2 Client ID and Client Secret')
    .option('--client-id <id>', 'Google Cloud OAuth2 Client ID')
    .option('--client-secret <secret>', 'Google Cloud OAuth2 Client Secret')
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
    .description('Log in to your Google AdMob account via OAuth2')
    .option('--headless', 'Start login in headless mode (no browser, manual code entry)')
    .action(async (options) => {
      try {
        await auth.login(options.headless);
        process.exit(0);
      } catch (error: any) {
        console.error(chalk.red(`\nLogin failed: ${error.message}`));
        process.exit(1);
      }
    });

  authCmd
    .command('status')
    .description('Show current authentication status')
    .action(() => {
      const creds = tokenStore.getCredentials();
      const token = tokenStore.getToken();

      console.log(chalk.bold('\n[Authentication Status]'));
      console.log(`  Credentials : ${creds ? chalk.green('Configured') : chalk.red('Not Configured')}`);
      console.log(`  Token       : ${token ? chalk.green('Logged In') : chalk.red('Not Logged In')}`);
    });

  authCmd
    .command('logout')
    .description('Clear all stored credentials and tokens')
    .action(() => {
      tokenStore.clear();
      console.log(chalk.yellow('All credentials and tokens have been removed.'));
    });
}
