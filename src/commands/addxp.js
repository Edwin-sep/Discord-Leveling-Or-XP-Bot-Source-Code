const { SlashCommandBuilder, EmbedBuilder, PermissionFlagsBits } = require('discord.js');
const { getUserData, updateUserData, getLevelFromXp } = require('../utils/dataManager');
const config = require('../config/config');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('addxp')
        .setDescription('Add XP to a user (Admin only)')
        .addUserOption(option =>
            option.setName('user')
                .setDescription('The user to add XP to')
                .setRequired(true)
        )
        .addIntegerOption(option =>
            option.setName('amount')
                .setDescription('The amount of XP to add')
                .setMinValue(1)
                .setRequired(true)
        )
        .setDefaultMemberPermissions(PermissionFlagsBits.Administrator),
    async execute(interaction) {
        const targetUser = interaction.options.getUser('user');
        const amount = interaction.options.getInteger('amount');
        
        if (targetUser.bot) {
            return await interaction.reply({
                content: '❌ You cannot add XP to bots!',
                ephemeral: true
            });
        }
        
        const userData = getUserData(interaction.guild.id, targetUser.id);
        const oldLevel = userData.level;
        const oldTotalXp = userData.totalXp;
        
        // Add XP
        userData.totalXp += amount;
        userData.xp += amount;
        
        // Check for level up
        const newLevel = getLevelFromXp(userData.totalXp);
        if (newLevel > userData.level) {
            userData.level = newLevel;
            userData.xp = 0; // Reset current level XP
        }
        
        updateUserData(interaction.guild.id, targetUser.id, userData);
        
        const embed = new EmbedBuilder()
            .setColor(config.successColor)
            .setTitle('✅ XP Added')
            .setDescription(`Successfully added ${amount.toLocaleString()} XP to ${targetUser.toString()}`)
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
            );
        
        if (newLevel > oldLevel) {
            embed.addFields({
                name: '🎉 Level Up!',
                value: `${targetUser.toString()} leveled up from ${oldLevel} to ${newLevel}!`,
                inline: false
            });
        }
        
        embed.setThumbnail(targetUser.displayAvatarURL({ dynamic: true }))
            .setFooter({
                text: `Added by ${interaction.user.tag}`,
                iconURL: interaction.user.displayAvatarURL()
            })
            .setTimestamp();
        
        await interaction.reply({ embeds: [embed] });
    }
};