require('dotenv').config();
const {ping, help} = require('./commands/basic.js')

const {Client, Events, GatewayIntentBits} = require('discord.js');
const {botm} = require("./commands/botm");
const client = new Client({intents: [GatewayIntentBits.Guilds]});

client.once(Events.ClientReady, (c) => {
    console.log('Client ready ' + c.user.tag);
});

client.on(Events.InteractionCreate, async (interaction) => {
    if (!interaction.isChatInputCommand()) return;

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
        }
    } catch (err) {
        console.error(err);
    }
})

client.login(process.env.DISCORD_TOKEN);
