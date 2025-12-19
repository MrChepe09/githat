const { readConfig, writeConfig } = require('../store/config');
const chalk = require('chalk');

function removeAccount(name) {
    const config = readConfig();
    const accounts = config.accounts;

    if(!accounts[name]) {
        console.log(chalk.red(`Account with name "${name}" does not exist.`));
        process.exit(1);
    }

    delete accounts[name];;
    writeConfig(config);
    console.log(chalk.green(`Account "${name}" removed successfully.`));
}

module.exports = removeAccount;