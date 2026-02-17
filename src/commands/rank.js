const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const { getUserData, getXpForLevel } = require('../utils/dataManager');
const config = require('../config/config');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('rank')
        .setDescription('Check your or another user\'s rank and XP')
        .addUserOption(option =>
            option.setName('user')
                .setDescription('The user to check (leave empty for yourself)')
                .setRequired(false)
        ),
    async execute(interaction) {
        const targetUser = interaction.options.getUser('user') || interaction.user;
        const userData = getUserData(interaction.guild.id, targetUser.id);
        
        const xpForNextLevel = getXpForLevel(userData.level);
        const progress = Math.floor((userData.xp / xpForNextLevel) * 100);
        
        const embed = new EmbedBuilder()
            .setColor(config.embedColor)
            .setTitle(`📊 Rank - ${targetUser.displayName}`)
            .setThumbnail(targetUser.displayAvatarURL({ dynamic: true }))
            .addFields(
                {
                    name: '🎯 Level',
                    value: `${userData.level}`,
                    inline: true
                },
                {
                    name: '✨ Current XP',
                    value: `${userData.xp}/${xpForNextLevel}`,
                    inline: true
                },
                {
                    name: '🏆 Total XP',
                    value: `${userData.totalXp.toLocaleString()}`,
                    inline: true
                },
                {
                    name: '📈 Progress to Next Level',
                    value: `${'▰'.repeat(Math.floor(progress / 10))}${'▱'.repeat(10 - Math.floor(progress / 10))} ${progress}%`,
                    inline: false
                }
            )
            .setFooter({
                text: `Keep chatting to earn more XP!`,
                iconURL: interaction.client.user.displayAvatarURL()
            })
            .setTimestamp();
        
        await interaction.reply({ embeds: [embed] });
    }
};