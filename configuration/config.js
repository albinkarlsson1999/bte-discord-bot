const fs = require('node:fs/promises');
const path = require('node:path');

const file = path.join(__dirname,'config.json');

async function loadConfig() {
    try {
        console.log("Loading configuration...");
        const text = await fs.readFile(file, 'utf8');
        return JSON.parse(text);
    } catch (error) {
        console.error(error);
    }
}

async function saveConfig(config) {
    try {
        console.log("Writing configuration file...");
        const text = JSON.stringify(config, null, 2)
        await fs.writeFile(file, text, 'utf8');
    } catch (error) {
        console.error(error);
    }
}

module.exports = {loadConfig, saveConfig};