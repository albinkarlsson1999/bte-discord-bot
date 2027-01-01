require('dotenv').config();
const {REST, Routes, SlashCommandBuilder} = require('discord.js');

const rest = new REST().setToken(process.env.DISCORD_TOKEN);
const adress = Routes.applicationGuildCommands(process.env.CLIENT_ID, process.env.GUILD_ID);

const commands = [new SlashCommandBuilder()
    .setName('ping')
    .setDescription('Ping...')
    .toJSON()
]

async function deploy() {
    try {
        await rest.put(adress, {body: commands})
        console.log("Registered " + commands.length + " commands.");
    } catch (err) {
        console.error(err);
    }
}

deploy();