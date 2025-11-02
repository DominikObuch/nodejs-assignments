const fs = require('fs');
const crypto = require('crypto');
const path = require('path');

async function hash(filePath) {
    return new Promise((resolve, reject) => {
        try {
            const resolvedPath = path.resolve(filePath);
            const hash = crypto.createHash('sha256');
            const readStream = fs.createReadStream(resolvedPath);

            readStream.on('data', (chunk) => {
                hash.update(chunk);
            });

            readStream.on('end', () => {
                const result = hash.digest('hex');
                console.log(result);
                resolve();
            });

            readStream.on('error', (err) => {
                reject(new Error('Operation failed'));
            });
        } catch (err) {
            reject(new Error('Operation failed'));
        }
    });
}

module.exports = { hash };
