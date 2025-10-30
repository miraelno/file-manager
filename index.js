import FileManager from './src/file-manager.js';

// Обработка аргументов командной строки
const args = process.argv.slice(2);
const usernameArg = args.find(arg => arg.startsWith('--username='));

if (usernameArg) {
    const username = usernameArg.split('=')[1];
    process.env.FILE_MANAGER_USERNAME = username;
}

// Создаем и запускаем файловый менеджер
const fileManager = new FileManager();