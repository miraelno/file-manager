import os from 'os';

class SystemInfo {
    static async os(args, currentDirectory) {
        if (args.length === 0) {
            throw new Error('Invalid input: flag is required');
        }
        const flag = args[0].split('--')[1].toLowerCase();

        const eol = os.EOL === '\r\n' ? 'CRLF' : 'LF';
        const cpus = os.cpus();

        switch (flag) {
            case 'eol':
                return {
                    message: `End-of-Line: ${eol}`
                };
            case 'cpus':
                return {
                    message: `CPU Model: ${cpus[0]?.model || 'Unknown'}\nCPU Cores: ${cpus.length}`
                };
            case 'homedir':
                return {
                    message: `Home Directory: ${os.homedir()}`
                };
            case 'username':
                return {
                    message: `Username: ${os.userInfo().username}`
                };
            case 'architecture':
                return {
                    message: `Architecture: ${os.arch()}`
                };
            default:
                throw new Error('Invalid input: unrecognized flag');
        }
    }
}

export default SystemInfo;