const { MessageFlags } = require("discord.js");
const commands = require("../commands.json");

async function ping(interaction) {
    console.log("Ping called")
    await interaction.reply('pong!')
}

async function help(interaction) {
    console.log("Help called")
    await interaction.reply('pong!')
    let text = ''

    for (const command of commands) {
        text += command.name + " : " + command.description + '\n';
    }

    await interaction.reply({content: text, flags: MessageFlags.Ephemeral})
}

module.exports = { ping, help }