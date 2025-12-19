const { readConfig } = require('../store/config');
const chalk = require('chalk');

function listAccounts() {
    const config = readConfig();
    const accounts = config.accounts;

    if(Object.keys(accounts).length === 0) {
        console.log(chalk.yellow('No accounts found.'));
        return;
    }

    console.log(chalk.blue("\n📂 GitHat Accounts:\n"));

  Object.entries(accounts).forEach(([key, value]) => {
    console.log(
      `${chalk.green(key)} → ${value.name} <${value.email}>`
    );
  });

  console.log("");
}

module.exports = listAccounts;