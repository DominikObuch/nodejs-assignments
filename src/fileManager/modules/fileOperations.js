const fs = require('fs');
const fsPromises = require('fs').promises;
const path = require('path');
const { pipeline } = require('stream').promises;

async function cat(filePath) {
    return new Promise((resolve, reject) => {
        const resolvedPath = path.resolve(filePath);
        const readStream = fs.createReadStream(resolvedPath, { encoding: 'utf8' });

        readStream.on('data', (chunk) => {
            process.stdout.write(chunk);
        });

        readStream.on('end', () => {
            console.log(); // New line at the end
            resolve();
        });

        readStream.on('error', (err) => {
            reject(new Error('Operation failed'));
        });
    });
}

async function add(fileName) {
    try {
        const filePath = path.resolve(fileName);
        await fsPromises.writeFile(filePath, '', { flag: 'wx' });
    } catch (err) {
        throw new Error('Operation failed');
    }
}

async function rn(oldPath, newFileName) {
    try {
        const resolvedOldPath = path.resolve(oldPath);
        const dir = path.dirname(resolvedOldPath);
        const newPath = path.join(dir, newFileName);

        await fsPromises.rename(resolvedOldPath, newPath);
    } catch (err) {
        throw new Error('Operation failed');
    }
}

async function cp(sourcePath, destDirectory) {
    try {
        const resolvedSource = path.resolve(sourcePath);
        const resolvedDestDir = path.resolve(destDirectory);
        const fileName = path.basename(resolvedSource);
        const destPath = path.join(resolvedDestDir, fileName);

        // Check if destination directory exists
        const stats = await fsPromises.stat(resolvedDestDir);
        if (!stats.isDirectory()) {
            throw new Error('Destination is not a directory');
        }

        const readStream = fs.createReadStream(resolvedSource);
        const writeStream = fs.createWriteStream(destPath);

        await pipeline(readStream, writeStream);
    } catch (err) {
        throw new Error('Operation failed');
    }
}

async function mv(sourcePath, destDirectory) {
    try {
        // First copy the file
        await cp(sourcePath, destDirectory);

        // Then delete the original
        const resolvedSource = path.resolve(sourcePath);
        await fsPromises.unlink(resolvedSource);
    } catch (err) {
        throw new Error('Operation failed');
    }
}

async function rm(filePath) {
    try {
        const resolvedPath = path.resolve(filePath);
        await fsPromises.unlink(resolvedPath);
    } catch (err) {
        throw new Error('Operation failed');
    }
}

async function mkdir(dirName) {
    try {
        const dirPath = path.resolve(dirName);
        await fsPromises.mkdir(dirPath);
    } catch (err) {
        throw new Error('Operation failed');
    }
}

module.exports = { cat, add, rn, cp, mv, rm, mkdir };
