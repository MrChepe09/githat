const { readConfig, writeConfig } = require('../store/config');
const { encrypt } = require('../utils/crypto');
const chalk = require('chalk');

async function addAccount(name, options) {
    try {
        const config = await readConfig();

        if(config.accounts[name]) {
            console.log(chalk.red(`Account with name "${name}" already exists.`));
            process.exit(1);
        }

        const { email, user, key, token } = options;
        
        if(!email || !user || (!key && !token)) {
            console.log(chalk.red('Missing required options. Please provide --email, --user, and either --key (SSH) or --token (HTTPS).'));
            process.exit(1);
        }

        config.accounts[name] = {
            name: user,
            email,
            sshKey: key || null,
            token: encrypt(token) || null,
        };

        writeConfig(config);
        console.log(chalk.green(`Account "${name}" added successfully.`));
    } catch (error) {
        console.error(chalk.red('An error occurred while adding the account:'), error);
        process.exit(1);
    }
}

module.exports = addAccount;