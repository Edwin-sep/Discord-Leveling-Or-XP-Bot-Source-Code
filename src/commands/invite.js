const { SlashCommandBuilder, EmbedBuilder, PermissionFlagsBits } = require('discord.js');
const config = require('../config/config');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('invite')
        .setDescription('Get the bot\'s invite link'),
    async execute(interaction) {
        const inviteLink = `https://discord.com/api/oauth2/authorize?client_id=${config.clientId}&permissions=414531184704&scope=bot%20applications.commands`;
        
        const embed = new EmbedBuilder()
            .setColor(config.embedColor)
            .setTitle('🤖 Invite Me to Your Server!')
            .setDescription(`Click the link below to add me to your server and start earning XP!`)
            .addFields(
                {
                    name: '🔗 Invite Link',
                    value: `[Click here to invite!](${inviteLink})`,
                    inline: false
                },
                {
                    name: '✅ Required Permissions',
                    value: '• Read Messages\n• Send Messages\n• Use Slash Commands\n• Embed Links\n• Read Message History',
                    inline: false
                }
            )
            .setThumbnail(interaction.client.user.displayAvatarURL({ dynamic: true }))
            .setFooter({
                text: 'Thank you for using our XP bot!',
                iconURL: interaction.client.user.displayAvatarURL()
            })
            .setTimestamp();
        
        await interaction.reply({ embeds: [embed] });
    }
};