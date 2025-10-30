import readline from 'readline';
import os from 'os';
import path from 'path';
import CommandDispatcher from './core/command-dispatcher.js';

class FileManager {
    constructor() {
        this.currentDirectory = os.homedir();
        this.rl = readline.createInterface({
            input: process.stdin,
            output: process.stdout
        });
        this.dispatcher = new CommandDispatcher();

        this.username = process.env.FILE_MANAGER_USERNAME || os.userInfo().username;

        this.setupSignalHandlers();

        this.showWelcome();
    }

    setupSignalHandlers() {
        const goodbyeMessage = `\nThank you for using File Manager, ${this.username}, goodbye!`
        process.on('SIGINT', () => {
            console.log(goodbyeMessage);
            this.rl.close();
            process.exit(0);
        });

        process.on('SIGTERM', () => {
            console.log(goodbyeMessage);
            this.rl.close();
            process.exit(0);
        });

        this.rl.on('SIGINT', () => {
            console.log(goodbyeMessage);
            this.rl.close();
            process.exit(0);
        });
    }

    showWelcome() {
        console.log(`Welcome to the File Manager, ${this.username}!`);
        this.showPrompt();
    }

    showPrompt() {
        this.rl.question(`You are currently in ${this.currentDirectory}\nEnter your command: `, (input) => {
            this.handleCommand(input.trim());
        });
    }

    async handleCommand(input) {

        if (input === '.exit') {
            this.exit();
            return;
        }

        try {
            const result = await this.dispatcher.execute(input, this.currentDirectory);

            // Если команда изменила директорию, обновляем текущую директорию
            if (result && result.newDirectory) {
                this.currentDirectory = result.newDirectory;
            }

            if (result && result.message) {
                console.log(result.message);
            }
        } catch (error) {
            console.error(`Operation failed: ${error.message}`);
        }

        this.showPrompt();
    }

    exit() {
        console.log('\nThank you for using File Manager, goodbye!');
        this.rl.close();
        process.exit(0);
    }
}

export default FileManager;