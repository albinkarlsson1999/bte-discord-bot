require('dotenv').config();

const { Client, Events, GatewayIntentBits} = require('discord.js');
const client = new Client({intents: [GatewayIntentBits.Guilds]});

client.once(Events.ClientReady, (c) => {
    console.log('Client ready ' + c.user.tag);
});

client.login(process.env.DISCORD_TOKEN);
