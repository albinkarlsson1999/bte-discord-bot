require('dotenv').config();

const { Client, Events, GatewayIntentBits} = require('discord.js');
const client = new Client({intents: [GatewayIntentBits.Guilds]});

client.once(Events.ClientReady, (c) => {
    console.log('Client ready ' + c.user.tag);
});

client.on(Events.InteractionCreate, async (interaction) => {
    if (!interaction.isChatInputCommand()) return;

    if (interaction.commandName === 'ping') {
        await interaction.reply('pong!')
    }
})

client.login(process.env.DISCORD_TOKEN);
