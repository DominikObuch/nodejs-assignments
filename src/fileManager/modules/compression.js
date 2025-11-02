const fs = require('fs');
const path = require('path');
const zlib = require('zlib');
const { pipeline } = require('stream').promises;

async function compress(sourcePath, destPath) {
    try {
        const resolvedSource = path.resolve(sourcePath);
        const resolvedDest = path.resolve(destPath);

        const readStream = fs.createReadStream(resolvedSource);
        const writeStream = fs.createWriteStream(resolvedDest);
        const brotli = zlib.createBrotliCompress();

        await pipeline(readStream, brotli, writeStream);
    } catch (err) {
        throw new Error('Operation failed');
    }
}

async function decompress(sourcePath, destPath) {
    try {
        const resolvedSource = path.resolve(sourcePath);
        const resolvedDest = path.resolve(destPath);

        const readStream = fs.createReadStream(resolvedSource);
        const writeStream = fs.createWriteStream(resolvedDest);
        const brotli = zlib.createBrotliDecompress();

        await pipeline(readStream, brotli, writeStream);
    } catch (err) {
        throw new Error('Operation failed');
    }
}

module.exports = { compress, decompress };
