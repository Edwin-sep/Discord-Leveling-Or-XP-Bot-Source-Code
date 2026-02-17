const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const config = require('../config/config');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('help')
        .setDescription('Get help and information about bot commands'),
    async execute(interaction) {
        const embed = new EmbedBuilder()
            .setColor(config.embedColor)
            .setTitle('🤖 XP Bot Help')
            .setDescription('Here are all the available commands and how the XP system works!')
            .addFields(
                {
                    name: '📊 User Commands',
                    value: '`/rank` - Check your or another user\'s rank\n`/leaderboard` - View the server leaderboard\n`/help` - Show this help message\n`/invite` - Get the bot invite link\n`/stats` - View bot statistics\n`/report` - Report a bug to the owner',
                    inline: false
                },
                {
                    name: '⚡ Admin Commands',
                    value: '`/setxp` - Set a user\'s total XP\n`/setlevel` - Set a user\'s level\n`/addxp` - Add XP to a user\n`/addlevel` - Add levels to a user',
                    inline: false
                },
                {
                    name: '🎯 How XP Works',
                    value: `• Earn ${config.xp.minXp}-${config.xp.maxXp} XP per message\n• ${config.xp.cooldown / 1000} second cooldown between XP gains\n• Level up when you reach required XP\n• Get notified via DM when you level up`,
                    inline: false
                },
                {
                    name: '🔗 Useful Links',
                    value: '[Invite Bot](https://discord.com/api/oauth2/authorize?client_id=' + config.clientId + '&permissions=414531184704&scope=bot%20applications.commands) | [Support Server](https://discord.gg/support)',
                    inline: false
                }
            )
            .setThumbnail(interaction.client.user.displayAvatarURL({ dynamic: true }))
            .setFooter({
                text: 'XP Bot - Level up by chatting!',
                iconURL: interaction.client.user.displayAvatarURL()
            })
            .setTimestamp();
        
        await interaction.reply({ embeds: [embed] });
    }
};