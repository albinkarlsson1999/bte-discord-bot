const fs = require('node:fs/promises');
const path = require('node:path');

const file = path.join(__dirname,'config.json');

async function loadConfig() {
    const text = await fs.readFile(file, 'utf8');
    return JSON.parse(text);
}

async function saveConfig(config) {
    const text = JSON.stringify(config, null, 2)
    await fs.writeFile(file, text, 'utf8');
}

module.exports = {loadConfig, saveConfig};