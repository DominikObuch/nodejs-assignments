const fs = require('fs').promises;
const path = require('path');

async function up() {
    const currentDir = process.cwd();
    const parentDir = path.dirname(currentDir);

    // Don't go above root directory
    if (currentDir !== parentDir) {
        process.chdir(parentDir);
    }
}

async function cd(targetPath) {
    try {
        const resolvedPath = path.resolve(targetPath);
        process.chdir(resolvedPath);
    } catch (err) {
        throw new Error('Operation failed');
    }
}

async function ls() {
    try {
        const currentDir = process.cwd();
        const items = await fs.readdir(currentDir, { withFileTypes: true });

        const folders = [];
        const files = [];

        for (const item of items) {
            if (item.isDirectory()) {
                folders.push({ name: item.name, type: 'directory' });
            } else {
                files.push({ name: item.name, type: 'file' });
            }
        }

        // Sort alphabetically
        folders.sort((a, b) => a.name.localeCompare(b.name));
        files.sort((a, b) => a.name.localeCompare(b.name));

        // Combine and display
        const allItems = [...folders, ...files];

        if (allItems.length === 0) {
            console.log('Empty directory');
            return;
        }

        console.table(allItems);
    } catch (err) {
        throw new Error('Operation failed');
    }
}

module.exports = { up, cd, ls };
