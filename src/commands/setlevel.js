const { SlashCommandBuilder, EmbedBuilder, PermissionFlagsBits } = require('discord.js');
const { getUserData, updateUserData, getXpForLevel } = require('../utils/dataManager');
const config = require('../config/config');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('setlevel')
        .setDescription('Set a user\'s level (Admin only)')
        .addUserOption(option =>
            option.setName('user')
                .setDescription('The user to set level for')
                .setRequired(true)
        )
        .addIntegerOption(option =>
            option.setName('level')
                .setDescription('The level to set')
                .setMinValue(0)
                .setRequired(true)
        )
        .setDefaultMemberPermissions(PermissionFlagsBits.Administrator),
    async execute(interaction) {
        const targetUser = interaction.options.getUser('user');
        const level = interaction.options.getInteger('level');
        
        if (targetUser.bot) {
            return await interaction.reply({
                content: '❌ You cannot set level for bots!',
                ephemeral: true
            });
        }
        
        const userData = getUserData(interaction.guild.id, targetUser.id);
        const oldLevel = userData.level;
        const oldTotalXp = userData.totalXp;
        
        // Calculate total XP for the new level
        let totalXpForLevel = 0;
        for (let i = 0; i < level; i++) {
            totalXpForLevel += getXpForLevel(i);
        }
        
        // Update user data
        userData.level = level;
        userData.totalXp = totalXpForLevel;
        userData.xp = 0; // Reset current level XP
        
        updateUserData(interaction.guild.id, targetUser.id, userData);
        
        const embed = new EmbedBuilder()
            .setColor(config.successColor)
            .setTitle('✅ Level Updated')
            .setDescription(`Successfully updated level for ${targetUser.toString()}`)
            .addFields(
                {
                    name: '📊 Old Stats',
                    value: `Level ${oldLevel} (${oldTotalXp.toLocaleString()} XP)`,
                    inline: true
                },
                {
                    name: '📊 New Stats',
                    value: `Level ${userData.level} (${userData.totalXp.toLocaleString()} XP)`,
                    inline: true
                }
            )
            .setThumbnail(targetUser.displayAvatarURL({ dynamic: true }))
            .setFooter({
                text: `Updated by ${interaction.user.tag}`,
                iconURL: interaction.user.displayAvatarURL()
            })
            .setTimestamp();
        
        await interaction.reply({ embeds: [embed] });
    }
};