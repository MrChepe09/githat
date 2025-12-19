const parsePrefixedCommand = require('./core/parser');
const executeGitCommand = require('./core/executor');
const { readConfig } = require('./store/config');

const parsed = parsePrefixedCommand(process.argv);

if(parsed) {
    const { account, command } = parsed;
    const config = readConfig();

    if(!config.accounts[account]) {
        console.error(`Account "${account}" not found in configuration.`);
        process.exit(1);
    }

    executeGitCommand({
        account: config.accounts[account],
        command,
    });
} else {
    if (process.argv[2] === 'git') {
        const { loadRepoConfig } = require('./utils/repo');
        const config = readConfig();

        let repoConfig;
        try {
            repoConfig = loadRepoConfig();
        } catch {
            console.error("❌ Not inside a git repository");
            process.exit(1);
        }

        if (!repoConfig?.account) {
            console.error("❌ No account bound to this repository");
            process.exit(1);
        }

        const account = config.accounts[repoConfig.account];

        if (!account) {
            console.error(
                `❌ Bound account "${repoConfig.account}" not found`
            );
            process.exit(1);
        }

        executeGitCommand({
            account,
            command: process.argv.slice(2),
        });

        return;
    }

    require('./cli');
}