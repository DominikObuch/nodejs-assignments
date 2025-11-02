const readline = require('readline');
const os = require('os');
const path = require('path');

// Import modules
const navigation = require('./modules/navigation');
const fileOps = require('./modules/fileOperations');
const osInfo = require('./modules/osInfo');
const hashModule = require('./modules/hash');
const compression = require('./modules/compression');

let userName = '';

// Parse username from command line arguments
function parseUsername() {
    const args = process.argv.slice(2);
    for (const arg of args) {
        if (arg.startsWith('--username=')) {
            return arg.substring('--username='.length);
        }
    }
    return 'User';
}

// Display current working directory
function showWorkingDirectory() {
    console.log(`You are currently in ${process.cwd()}`);
}

// Process user command
async function processCommand(input) {
    const trimmed = input.trim();

    if (!trimmed) {
        return;
    }

    if (trimmed === '.exit') {
        console.log(`Thank you for using File Manager, ${userName}, goodbye!`);
        process.exit(0);
    }

    const parts = trimmed.split(' ');
    const command = parts[0];
    const args = parts.slice(1);

    try {
        switch (command) {
            // Navigation
            case 'up':
                await navigation.up();
                break;

            case 'cd':
                if (args.length < 1) {
                    throw new Error('Invalid input');
                }
                await navigation.cd(args[0]);
                break;

            case 'ls':
                await navigation.ls();
                break;

            // File operations
            case 'cat':
                if (args.length < 1) {
                    throw new Error('Invalid input');
                }
                await fileOps.cat(args[0]);
                break;

            case 'add':
                if (args.length < 1) {
                    throw new Error('Invalid input');
                }
                await fileOps.add(args[0]);
                break;

            case 'rn':
                if (args.length < 2) {
                    throw new Error('Invalid input');
                }
                await fileOps.rn(args[0], args[1]);
                break;

            case 'cp':
                if (args.length < 2) {
                    throw new Error('Invalid input');
                }
                await fileOps.cp(args[0], args[1]);
                break;

            case 'mv':
                if (args.length < 2) {
                    throw new Error('Invalid input');
                }
                await fileOps.mv(args[0], args[1]);
                break;

            case 'rm':
                if (args.length < 1) {
                    throw new Error('Invalid input');
                }
                await fileOps.rm(args[0]);
                break;

            case 'mkdir':
                if (args.length < 1) {
                    throw new Error('Invalid input');
                }
                await fileOps.mkdir(args[0]);
                break;

            // OS info
            case 'os':
                osInfo.handleOsCommand(args);
                break;

            // Hash
            case 'hash':
                if (args.length < 1) {
                    throw new Error('Invalid input');
                }
                await hashModule.hash(args[0]);
                break;

            // Compression
            case 'compress':
                if (args.length < 2) {
                    throw new Error('Invalid input');
                }
                await compression.compress(args[0], args[1]);
                break;

            case 'decompress':
                if (args.length < 2) {
                    throw new Error('Invalid input');
                }
                await compression.decompress(args[0], args[1]);
                break;

            default:
                console.log('Invalid input');
        }
    } catch (err) {
        if (err.message === 'Invalid input') {
            console.log('Invalid input');
        } else {
            console.log('Operation failed');
        }
    }
}

// Main function
function main() {
    userName = parseUsername();

    // Set initial working directory to user's home
    process.chdir(os.homedir());

    console.log(`Welcome to the File Manager, ${userName}!`);
    showWorkingDirectory();

    const rl = readline.createInterface({
        input: process.stdin,
        output: process.stdout,
        prompt: ''
    });

    // Handle Ctrl+C
    rl.on('SIGINT', () => {
        console.log(`\nThank you for using File Manager, ${userName}, goodbye!`);
        process.exit(0);
    });

    rl.on('line', async (input) => {
        await processCommand(input);
        showWorkingDirectory();
        rl.prompt();
    });

    rl.prompt();
}

// Handle process SIGINT as fallback
process.on('SIGINT', () => {
    console.log(`\nThank you for using File Manager, ${userName}, goodbye!`);
    process.exit(0);
});

// Start the application
main();


