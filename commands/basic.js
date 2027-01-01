const { MessageFlags } = require("discord.js");
const commands = require("../commands.json");

async function ping(interaction) {
    await interaction.reply('pong!')
}

async function help(interaction) {
    let text = ''

    for (const command of commands) {
        text += command.name + " : " + command.description + '\n';
    }

    await interaction.reply({content: text, flags: MessageFlags.Ephemeral})
}

module.exports = { ping, help }