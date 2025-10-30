import path from 'path';


class PathUtils {

    static normalizePath(inputPath, currentDirectory) {
        if (!inputPath) {
            throw new Error('Path cannot be empty');
        }

        let resolvedPath;
        if (path.isAbsolute(inputPath)) {
            resolvedPath = path.normalize(inputPath);
        } else {
            resolvedPath = path.resolve(currentDirectory, inputPath);
        }

        return resolvedPath;
    }

    static isPathSafe(targetPath, basePath = process.cwd()) {
        const normalizedTarget = path.resolve(targetPath);
        const normalizedBase = path.resolve(basePath);

        return normalizedTarget.startsWith(normalizedBase);
    }

    static getFileExtension(filePath) {
        return path.extname(filePath).toLowerCase();
    }

    static getBaseName(filePath) {
        return path.basename(filePath, path.extname(filePath));
    }
}

export default PathUtils;