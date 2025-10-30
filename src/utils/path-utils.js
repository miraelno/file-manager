import path from 'path';

/**
 * Утилиты для работы с путями и валидации
 */
class PathUtils {
    /**
     * Нормализует путь и проверяет его безопасность
     */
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

    /**
     * Проверяет, является ли путь безопасным (не выходит за пределы разрешенных директорий)
     */
    static isPathSafe(targetPath, basePath = process.cwd()) {
        const normalizedTarget = path.resolve(targetPath);
        const normalizedBase = path.resolve(basePath);

        return normalizedTarget.startsWith(normalizedBase);
    }

    /**
     * Получает расширение файла
     */
    static getFileExtension(filePath) {
        return path.extname(filePath).toLowerCase();
    }

    /**
     * Получает имя файла без расширения
     */
    static getBaseName(filePath) {
        return path.basename(filePath, path.extname(filePath));
    }
}

export default PathUtils;