const { SlashCommandBuilder, EmbedBuilder, PermissionFlagsBits } = require('discord.js');
const { getUserData, updateUserData, getXpForLevel } = require('../utils/dataManager');
const config = require('../config/config');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('addlevel')
        .setDescription('Add levels to a user (Admin only)')
        .addUserOption(option =>
            option.setName('user')
                .setDescription('The user to add levels to')
                .setRequired(true)
        )
        .addIntegerOption(option =>
            option.setName('levels')
                .setDescription('The number of levels to add')
                .setMinValue(1)
                .setRequired(true)
        )
        .setDefaultMemberPermissions(PermissionFlagsBits.Administrator),
    async execute(interaction) {
        const targetUser = interaction.options.getUser('user');
        const levels = interaction.options.getInteger('levels');
        
        if (targetUser.bot) {
            return await interaction.reply({
                content: '❌ You cannot add levels to bots!',
                ephemeral: true
            });
        }
        
        const userData = getUserData(interaction.guild.id, targetUser.id);
        const oldLevel = userData.level;
        const oldTotalXp = userData.totalXp;
        
        // Calculate XP for the new levels
        let xpToAdd = 0;
        for (let i = userData.level; i < userData.level + levels; i++) {
            xpToAdd += getXpForLevel(i);
        }
        
        // Update user data
        userData.level += levels;
        userData.totalXp += xpToAdd;
        userData.xp = 0; // Reset current level XP
        
        updateUserData(interaction.guild.id, targetUser.id, userData);
        
        const embed = new EmbedBuilder()
            .setColor(config.successColor)
            .setTitle('✅ Levels Added')
            .setDescription(`Successfully added ${levels} level(s) to ${targetUser.toString()}`)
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
                },
                {
                    name: '🎉 Level Increase',
                    value: `+${levels} level(s) (+${xpToAdd.toLocaleString()} XP)`,
                    inline: false
                }
            )
            .setThumbnail(targetUser.displayAvatarURL({ dynamic: true }))
            .setFooter({
                text: `Added by ${interaction.user.tag}`,
                iconURL: interaction.user.displayAvatarURL()
            })
            .setTimestamp();
        
        await interaction.reply({ embeds: [embed] });
    }
};