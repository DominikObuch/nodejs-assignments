const os = require('os');

function getEOL() {
    const eol = os.EOL;
    console.log(JSON.stringify(eol));
}

function getCPUs() {
    const cpus = os.cpus();
    console.log(`Overall amount of CPUs: ${cpus.length}`);
    cpus.forEach((cpu, index) => {
        console.log(`CPU ${index + 1}: ${cpu.model}, ${(cpu.speed / 1000).toFixed(2)} GHz`);
    });
}

function getHomeDir() {
    console.log(os.homedir());
}

function getUsername() {
    console.log(os.userInfo().username);
}

function getArchitecture() {
    console.log(os.arch());
}

function handleOsCommand(args) {
    if (!args || args.length === 0) {
        throw new Error('Invalid input');
    }

    const option = args[0];

    switch (option) {
        case '--EOL':
            getEOL();
            break;
        case '--cpus':
            getCPUs();
            break;
        case '--homedir':
            getHomeDir();
            break;
        case '--username':
            getUsername();
            break;
        case '--architecture':
            getArchitecture();
            break;
        default:
            throw new Error('Invalid input');
    }
}

module.exports = { handleOsCommand };
