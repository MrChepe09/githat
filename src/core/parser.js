function parsePrefixedCommand(argv) {

    const prefix = argv[2];
    if(!prefix || !prefix.endsWith(':')) {
        return null;
    }

    const account = prefix.slice(0, -1); // Remove the trailing ':'
    const command = argv.slice(3); // The rest of the arguments

    return { account, command };
}

module.exports = parsePrefixedCommand;