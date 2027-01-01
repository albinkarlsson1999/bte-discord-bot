require('dotenv').config();
const {ping, help} = require('./commands/basic.js')

const {Client, Events, GatewayIntentBits} = require('discord.js');
const {botm} = require("./commands/botm");
const {config} = require("dotenv");
const { updateConfig } = require('./commands/config.js');
const client = new Client({intents: [GatewayIntentBits.Guilds]});

client.once(Events.ClientReady, (c) => {
    console.log('Client ready ' + c.user.tag);
});

client.on(Events.InteractionCreate, async (interaction) => {
    if (!interaction.isChatInputCommand()) return;

    console.log(`${interaction.user.tag} ran /${interaction.commandName}`);

    try {
        switch (interaction.commandName) {
            case 'ping':
                await ping(interaction);
                break;

            case 'help':
                await help(interaction);
                break;

            case 'botm':
                await botm(interaction);
                break;

            case 'config':
                await updateConfig(interaction);
                break;

                default:
                    console.log(`Unknown command: ${interaction.commandName}`);
        }
    } catch (err) {
        console.error(err);
    }
})

console.log("Client logging in with token...")
client.login(process.env.DISCORD_TOKEN);
