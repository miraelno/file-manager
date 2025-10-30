import crypto from 'crypto';
import fs from 'fs';
import path from 'path';

class HashCommands {
    static async hash(args, currentDirectory) {
        if (args.length === 0) {
            throw new Error('Invalid input: file path is required');
        }

        const filePath = path.resolve(currentDirectory, args[0]);

        try {
            const stats = await fs.promises.stat(filePath);
            if (!stats.isFile()) {
                throw new Error('Operation failed: target is not a file');
            }

            return new Promise((resolve, reject) => {
                const hash = crypto.createHash('sha256');
                const readStream = fs.createReadStream(filePath);

                readStream.on('data', (chunk) => {
                    hash.update(chunk);
                });

                readStream.on('end', () => {
                    const fileHash = hash.digest('hex');
                    resolve({
                        message: `SHA256 hash of ${args[0]}: ${fileHash}`
                    });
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
}

export default HashCommands;