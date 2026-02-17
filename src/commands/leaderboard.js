const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const { getGuildLeaderboard } = require('../utils/dataManager');
const config = require('../config/config');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('leaderboard')
        .setDescription('View the server\'s XP leaderboard')
        .addIntegerOption(option =>
            option.setName('limit')
                .setDescription('Number of users to show (1-20)')
                .setMinValue(1)
                .setMaxValue(20)
                .setRequired(false)
        ),
    async execute(interaction) {
        const limit = interaction.options.getInteger('limit') || 10;
        const leaderboard = getGuildLeaderboard(interaction.guild.id, limit);
        
        if (leaderboard.length === 0) {
            return await interaction.reply({
                content: '📊 No users with XP found in this server yet!',
                ephemeral: true
            });
        }
        
        const embed = new EmbedBuilder()
            .setColor(config.embedColor)
            .setTitle(`🏆 ${interaction.guild.name} Leaderboard`)
            .setThumbnail(interaction.guild.iconURL({ dynamic: true }))
            .setFooter({
                text: `Showing top ${leaderboard.length} users`,
                iconURL: interaction.client.user.displayAvatarURL()
            })
            .setTimestamp();
        
        const description = leaderboard.map((user, index) => {
            const medal = index === 0 ? '🥇' : index === 1 ? '🥈' : index === 2 ? '🥉' : `${index + 1}.`;
            return `${medal} <@${user.userId}> - Level **${user.level}** (${user.totalXp.toLocaleString()} XP)`;
        }).join('\n');
        
        embed.setDescription(description);
        
        await interaction.reply({ embeds: [embed] });
    }
};