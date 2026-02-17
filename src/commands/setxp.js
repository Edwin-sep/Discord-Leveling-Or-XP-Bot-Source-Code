const { SlashCommandBuilder, EmbedBuilder, PermissionFlagsBits } = require('discord.js');
const { getUserData, updateUserData, getLevelFromXp } = require('../utils/dataManager');
const config = require('../config/config');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('setxp')
        .setDescription('Set a user\'s XP (Admin only)')
        .addUserOption(option =>
            option.setName('user')
                .setDescription('The user to set XP for')
                .setRequired(true)
        )
        .addIntegerOption(option =>
            option.setName('amount')
                .setDescription('The amount of XP to set')
                .setMinValue(0)
                .setRequired(true)
        )
        .setDefaultMemberPermissions(PermissionFlagsBits.Administrator),
    async execute(interaction) {
        const targetUser = interaction.options.getUser('user');
        const amount = interaction.options.getInteger('amount');
        
        if (targetUser.bot) {
            return await interaction.reply({
                content: '❌ You cannot set XP for bots!',
                ephemeral: true
            });
        }
        
        const userData = getUserData(interaction.guild.id, targetUser.id);
        const oldLevel = userData.level;
        const oldTotalXp = userData.totalXp;
        
        // Update XP
        userData.totalXp = amount;
        userData.level = getLevelFromXp(amount);
        userData.xp = 0; // Reset current level XP
        
        updateUserData(interaction.guild.id, targetUser.id, userData);
        
        const embed = new EmbedBuilder()
            .setColor(config.successColor)
            .setTitle('✅ XP Updated')
            .setDescription(`Successfully updated XP for ${targetUser.toString()}`)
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