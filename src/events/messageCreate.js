const { Events } = require('discord.js');
const { getUserData, updateUserData, getLevelFromXp } = require('../utils/dataManager');
const config = require('../config/config');

module.exports = {
    name: Events.MessageCreate,
    async execute(message) {
        // Ignore bot messages and DMs
        if (message.author.bot || !message.guild) return;
        
        const guildId = message.guild.id;
        const userId = message.author.id;
        const userData = getUserData(guildId, userId);
        
        // Check cooldown
        const now = Date.now();
        if (now - userData.lastMessage < config.xp.cooldown) return;
        
        // Calculate XP gain
        const xpGain = Math.floor(Math.random() * (config.xp.maxXp - config.xp.minXp + 1)) + config.xp.minXp;
        
        // Update user data
        const oldLevel = userData.level;
        userData.totalXp += xpGain;
        userData.xp += xpGain;
        userData.lastMessage = now;
        
        // Calculate new level
        const newLevel = getLevelFromXp(userData.totalXp);
        
        // Check for level up
        if (newLevel > oldLevel) {
            userData.level = newLevel;
            userData.xp = 0; // Reset current level XP
            
            // Send level up DM
            try {
                const levelUpEmbed = {
                    color: parseInt(config.successColor.replace('#', ''), 16),
                    title: '🎉 Level Up!',
                    description: `Congratulations! You've reached **Level ${newLevel}** in **${message.guild.name}**!`,
                    thumbnail: {
                        url: message.author.displayAvatarURL({ dynamic: true })
                    },
                    fields: [
                        {
                            name: '🆙 New Level',
                            value: `${newLevel}`,
                            inline: true
                        },
                        {
                            name: '✨ Total XP',
                            value: `${userData.totalXp.toLocaleString()}`,
                            inline: true
                        }
                    ],
                    footer: {
                        text: `Keep chatting to earn more XP!`,
                        icon_url: message.client.user.displayAvatarURL()
                    },
                    timestamp: new Date().toISOString()
                };
                
                await message.author.send({ embeds: [levelUpEmbed] });
            } catch (error) {
                console.log(`Couldn't send level up DM to ${message.author.tag}: ${error.message}`);
            }
        }
        
        // Save updated data
        updateUserData(guildId, userId, userData);
    }
};