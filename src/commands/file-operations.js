import fs from 'fs';
import path from 'path';
import { pipeline } from 'stream/promises';

class FileOperations {
    static async cat(args, currentDirectory) {
        if (args.length === 0) {
            throw new Error('Invalid input: file path is required');
        }

        const filePath = path.resolve(currentDirectory, args[0]);

        try {
            await fs.promises.access(filePath);
            const stats = await fs.promises.stat(filePath);

            if (!stats.isFile()) {
                throw new Error('Operation failed: target is not a file');
            }

            return new Promise((resolve, reject) => {
                const readStream = fs.createReadStream(filePath, { encoding: 'utf8' });
                let content = '';

                readStream.on('data', (chunk) => {
                    content += chunk;
                });

                readStream.on('end', () => {
                    resolve({ message: content });
                });

                readStream.on('error', (error) => {
                    reject(new Error(`Operation failed: ${error.message}`));
                });
            });
        } catch (error) {
            if (error.code === 'ENOENT') {
                throw new Error('Operation failed: file does not exist');
            }
            throw new Error(`Operation failed: ${error.message}`);
        }
    }

    static async add(args, currentDirectory) {
        if (args.length === 0) {
            throw new Error('Invalid input: file name is required');
        }

        const fileName = args[0];
        const filePath = path.resolve(currentDirectory, fileName);

        try {
            await fs.promises.access(filePath);
            throw new Error('Operation failed: file already exists');
        } catch (error) {
            if (error.code !== 'ENOENT') {
                throw error;
            }
        }

        return new Promise((resolve, reject) => {
            const writeStream = fs.createWriteStream(filePath);

            writeStream.on('finish', () => {
                resolve({ message: `File created: ${fileName}` });
            });

            writeStream.on('error', (error) => {
                reject(new Error(`Operation failed: ${error.message}`));
            });

            writeStream.end();
        });
    }

    static async mkdir(args, currentDirectory) {
        if (args.length === 0) {
            throw new Error('Invalid input: directory name is required');
        }
        const dirName = args[0];
        const dirPath = path.resolve(currentDirectory, dirName);
        try {
            await fs.promises.mkdir(dirPath);
            return { message: `Directory created: ${dirName}` };
        } catch (error) {
            if (error.code === 'EEXIST') {
                throw new Error('Operation failed: directory already exists');
            }
            throw new Error(`Operation failed: ${error.message}`);
        }
    }

    static async rn(args, currentDirectory) {
        if (args.length < 2) {
            throw new Error('Invalid input: old and new names are required');
        }

        const oldPath = path.resolve(currentDirectory, args[0]);
        const newPath = path.resolve(currentDirectory, args[1]);

        try {
            await fs.promises.access(oldPath);
            await fs.promises.rename(oldPath, newPath);
            return { message: `Renamed: ${args[0]} -> ${args[1]}` };
        } catch (error) {
            if (error.code === 'ENOENT') {
                throw new Error('Operation failed: source file/directory does not exist');
            }
            throw new Error(`Operation failed: ${error.message}`);
        }
    }

    static async cp(args, currentDirectory) {
        if (args.length < 2) {
            throw new Error('Invalid input: source and destination paths are required');
        }

        const sourcePath = path.resolve(currentDirectory, args[0]);
        const destPath = path.resolve(currentDirectory, args[1]);

        try {
            const stats = await fs.promises.stat(sourcePath);
            if (!stats.isFile()) {
                throw new Error('Operation failed: source is not a file');
            }

            await pipeline(
                fs.createReadStream(sourcePath),
                fs.createWriteStream(destPath)
            );

            return { message: `File copied: ${args[0]} -> ${args[1]}` };
        } catch (error) {
            if (error.code === 'ENOENT') {
                throw new Error('Operation failed: source file does not exist');
            }
            throw new Error(`Operation failed: ${error.message}`);
        }
    }

    static async mv(args, currentDirectory) {
        if (args.length < 2) {
            throw new Error('Invalid input: source and destination paths are required');
        }

        const sourcePath = path.resolve(currentDirectory, args[0]);
        const destPath = path.resolve(currentDirectory, args[1]);

        try {
            await fs.promises.access(sourcePath);

            const stats = await fs.promises.stat(sourcePath);
            if (stats.isFile()) {
                await pipeline(
                    fs.createReadStream(sourcePath),
                    fs.createWriteStream(destPath)
                );

                await fs.promises.unlink(sourcePath);
            } else {
                await fs.promises.rename(sourcePath, destPath);
            }

            return { message: `Moved: ${args[0]} -> ${args[1]}` };
        } catch (error) {
            if (error.code === 'ENOENT') {
                throw new Error('Operation failed: source file/directory does not exist');
            }
            throw new Error(`Operation failed: ${error.message}`);
        }
    }

    static async rm(args, currentDirectory) {
        if (args.length === 0) {
            throw new Error('Invalid input: file path is required');
        }

        const filePath = path.resolve(currentDirectory, args[0]);

        try {
            const stats = await fs.promises.stat(filePath);
            if (!stats.isFile()) {
                throw new Error('Operation failed: target is not a file');
            }

            await fs.promises.unlink(filePath);
            return { message: `File deleted: ${args[0]}` };
        } catch (error) {
            if (error.code === 'ENOENT') {
                throw new Error('Operation failed: file does not exist');
            }
            throw new Error(`Operation failed: ${error.message}`);
        }
    }
}

export default FileOperations;