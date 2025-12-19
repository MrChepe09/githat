const { Command } = require('commander');
const addAccount = require('./account/add');
const listAccounts = require('./account/list');
const removeAccount = require('./account/remove');
const repoStatus = require('./account/status');
const bindAccount = require('./account/bind');

const program = new Command();

program
    .name('githat')
    .description("Manage multiple GitHub accounts easily")
    .version('1.0.0');

program
    .command('add <name>')
    .description('Add a new GitHub account')
    .requiredOption('--email <email>', 'Email associated with the GitHub account')
    .requiredOption('--user <username>', 'GitHub username')
    .option('--key <sshKey>', 'SSH key for the GitHub account')
    .option('--token <token>', 'Personal access token for HTTPS authentication')
    .action(addAccount);

program
    .command('list')
    .description('List all configured GitHub accounts')
    .action(listAccounts);

program
    .command('remove <name>')
    .description('Remove a GitHub account by name')
    .action(removeAccount);

program
  .command('status')
  .description('Show active GitHat account for current repository')
  .action(repoStatus);

program
  .command("bind <name>")
  .description("Bind a GitHat account to current repository")
  .action(bindAccount);

program.parse(process.argv);