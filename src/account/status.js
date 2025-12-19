const { loadRepoConfig } = require('../utils/repo');
const { readConfig } = require('../store/config');
const chalk = require('chalk');

module.exports = () => {
  let repoConfig;

  try {
    repoConfig = loadRepoConfig();
  } catch (err) {
    console.error(chalk.red('❌ Not inside a git repository'));
    process.exit(1);
  }

  if (!repoConfig || !repoConfig.account) {
    console.log(chalk.yellow('⚠️ This repository is not bound to any GitHat account'));
    return;
  }

  const config = readConfig();
  const accounts = config.accounts;
  const account = accounts[repoConfig.account];

  if (!account) {
    console.log(chalk.yellow(`⚠️ Bound account "${repoConfig.account}" not found in config`));
    return;
  }

  console.log(chalk.green(`🔗 Repository bound to account: ${repoConfig.account}`));
  console.log(chalk.green(`👤 GitHub User: ${account.name}`));
  console.log(chalk.green(`📧 Email: ${account.email}`));
};
