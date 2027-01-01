const { MessageFlags } = require('discord.js');
const { loadConfig, saveConfig } = require('../configuration/config.js');

async function updateConfig(interaction) {
    const channel = interaction.options.getChannel('channel');
    const role = interaction.options.getRole('role');

    console.log("Loading configuration...");
    const config = await loadConfig();

    if (channel) {
        config.botmChannelId = channel.id;
    }
    if (role) {
        config.botmRoleId = role.id;
    }

    console.log("Updating a config...");
    await saveConfig(config);

    await interaction.reply({ content: 'Config updated', flags: MessageFlags.Ephemeral });
}

module.exports = { updateConfig };