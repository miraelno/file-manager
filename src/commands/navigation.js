import { promises as fs } from 'fs';
import path from 'path';
import { styleText } from 'node:util';


class NavigationCommands {
    static async up(args, currentDirectory) {
        const parentDir = path.dirname(currentDirectory);

        if (parentDir === currentDirectory) {
            throw new Error('Already at the root directory');
        }

        return {
            newDirectory: parentDir,
            message: `Changed directory to: ${parentDir}`
        };
    }

    static async cd(args, currentDirectory) {
        if (args.length === 0) {
            throw new Error('Invalid input: path argument is required');
        }

        const targetPath = args[0];
        let absolutePath;

        if (path.isAbsolute(targetPath)) {
            absolutePath = targetPath;
        } else {
            absolutePath = path.resolve(currentDirectory, targetPath);
        }

        try {
            const stats = await fs.stat(absolutePath);
            if (!stats.isDirectory()) {
                throw new Error('Operation failed: target is not a directory');
            }

            return {
                newDirectory: absolutePath,
                message: `Changed directory to: ${absolutePath}`
            };
        } catch (error) {
            if (error.code === 'ENOENT') {
                throw new Error('Operation failed: directory does not exist');
            }
            throw error;
        }
    }

    static async ls(args, currentDirectory) {
        try {
            const items = await fs.readdir(currentDirectory, { withFileTypes: true });

            if (items.length === 0) {
                return { message: 'Directory is empty' };
            }

            const sorted = items.sort((a, b) => {
                if (a.isDirectory() && !b.isDirectory()) return -1;
                if (!a.isDirectory() && b.isDirectory()) return 1;
                return a.name.localeCompare(b.name);
            });

            let output = `${'Index'.padEnd(6)} ${'Name'.padEnd(6)} Type\n`;
            let index = 0;
            sorted.forEach(item => {
                const type = item.isDirectory() ? 'directory' : 'file';
                output += `${index.toString().padEnd(6)} ${item.name.padEnd(6)} ${type}\n`;
                index++;
            });

            return { message: output.trim() };
        } catch (error) {
            throw new Error(`Operation failed: ${error.message}`);
        }
    }
}

export default NavigationCommands;