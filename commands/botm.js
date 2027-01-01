const { MessageFlags } = require("discord.js");

async function botm(interaction) {
    const player = interaction.options.getString('player');
    const discord_user = interaction.options.getUser('discord_user');
    const country = interaction.options.getString('country');
    const image = interaction.options.getAttachment('image');

    const message = `We have a winner and it is ${discord_user}, MC username: ${player} with their build in ${country}! They will be awarded with the Build of the Month Winner role, a showcase on the BTE server and a warp in the special BOTM menu.`;

    await interaction.deferReply({ flags: MessageFlags.Ephemeral})

    const channel = await interaction.client.channels.fetch(process.env.BOTM_CHANNEL_ID);
    await channel.send({ content: message, files: [image.url] });

    const member = await interaction.guild.members.fetch(discord_user.id);
    await member.roles.add(process.env.BOTM_ROLE_ID);

    await interaction.editReply('Winner posted');
}

module.exports = { botm };