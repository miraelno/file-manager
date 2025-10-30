import NavigationCommands from '../commands/navigation.js';
import FileOperations from '../commands/file-operations.js';
import SystemInfo from '../commands/system-info.js';
import HashCommands from '../commands/hash.js';
import CompressionCommands from '../commands/compression.js';

class CommandDispatcher {
    constructor() {
        this.commands = new Map();
        this.initializeCommands();
    }

    initializeCommands() {
        this.commands.set('up', NavigationCommands.up);
        this.commands.set('cd', NavigationCommands.cd);
        this.commands.set('ls', NavigationCommands.ls);

        this.commands.set('cat', FileOperations.cat);
        this.commands.set('add', FileOperations.add);
        this.commands.set('mkdir', FileOperations.mkdir);
        this.commands.set('rn', FileOperations.rn);
        this.commands.set('cp', FileOperations.cp);
        this.commands.set('mv', FileOperations.mv);
        this.commands.set('rm', FileOperations.rm);

        this.commands.set('os', SystemInfo.os);

        this.commands.set('hash', HashCommands.hash);

        this.commands.set('compress', CompressionCommands.compress);
        this.commands.set('decompress', CompressionCommands.decompress);
    }

    parseCommand(input) {
        const parts = input.trim().split(' ');
        const command = parts[0];
        const args = parts.slice(1);

        return { command, args };
    }

    async execute(input, currentDirectory) {
        const { command, args } = this.parseCommand(input);

        if (!this.commands.has(command)) {
            throw new Error('Invalid input');
        }

        const commandFunction = this.commands.get(command);
        return await commandFunction(args, currentDirectory);
    }
}

export default CommandDispatcher;