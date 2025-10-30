/**
 * Утилиты для валидации входных данных
 */
class ValidationUtils {
    /**
     * Проверяет, является ли строка пустой или содержит только пробелы
     */
    static isEmpty(str) {
        return !str || str.trim().length === 0;
    }

    /**
     * Валидирует имя файла/папки
     */
    static isValidFileName(fileName) {
        if (this.isEmpty(fileName)) {
            return false;
        }

        // Проверка на запрещенные символы в Windows
        const invalidChars = /[<>:"|?*\\\/]/;
        if (invalidChars.test(fileName)) {
            return false;
        }

        // Проверка на зарезервированные имена в Windows
        const reservedNames = [
            'CON', 'PRN', 'AUX', 'NUL',
            'COM1', 'COM2', 'COM3', 'COM4', 'COM5', 'COM6', 'COM7', 'COM8', 'COM9',
            'LPT1', 'LPT2', 'LPT3', 'LPT4', 'LPT5', 'LPT6', 'LPT7', 'LPT8', 'LPT9'
        ];

        const upperFileName = fileName.toUpperCase();
        if (reservedNames.includes(upperFileName)) {
            return false;
        }

        return true;
    }

    /**
     * Валидирует аргументы команды
     */
    static validateArgs(args, minCount = 0, maxCount = Infinity) {
        if (!Array.isArray(args)) {
            throw new Error('Invalid input: arguments must be an array');
        }

        if (args.length < minCount) {
            throw new Error(`Invalid input: at least ${minCount} argument(s) required`);
        }

        if (args.length > maxCount) {
            throw new Error(`Invalid input: at most ${maxCount} argument(s) allowed`);
        }

        return true;
    }
}

export default ValidationUtils;