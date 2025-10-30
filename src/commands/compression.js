import zlib from 'zlib';
import fs from 'fs';
import path from 'path';
import { pipeline } from 'stream/promises';

class CompressionCommands {
    static async compress(args, currentDirectory) {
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
                zlib.createBrotliCompress(),
                fs.createWriteStream(destPath)
            );

            return {
                message: `File compressed: ${args[0]} -> ${args[1]}`
            };
        } catch (error) {
            if (error.code === 'ENOENT') {
                throw new Error('Operation failed: source file does not exist');
            }
            throw new Error(`Operation failed: ${error.message}`);
        }
    }

    static async decompress(args, currentDirectory) {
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
                zlib.createBrotliDecompress(),
                fs.createWriteStream(destPath)
            );

            return {
                message: `File decompressed: ${args[0]} -> ${args[1]}`
            };
        } catch (error) {
            if (error.code === 'ENOENT') {
                throw new Error('Operation failed: source file does not exist');
            }
            throw new Error(`Operation failed: ${error.message}`);
        }
    }
}

export default CompressionCommands;