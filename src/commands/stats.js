const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const { loadData } = require('../utils/dataManager');
const config = require('../config/config');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('stats')
        .setDescription('View bot statistics and information'),
    async execute(interaction) {
        const data = loadData();
        let totalUsers = 0;
        let totalGuilds = Object.keys(data).length;
        
        // Count total users across all guilds
        for (const guildData of Object.values(data)) {
            totalUsers += Object.keys(guildData).length;
        }
        
        // Get bot owner
        const owner = await interaction.client.users.fetch(config.ownerId).catch(() => null);
        const ownerName = owner ? owner.tag : 'Unknown';
        
        // Calculate uptime
        const uptime = process.uptime();
        const days = Math.floor(uptime / 86400);
        const hours = Math.floor((uptime % 86400) / 3600);
        const minutes = Math.floor((uptime % 3600) / 60);
        const uptimeString = `${days}d ${hours}h ${minutes}m`;
        
        const embed = new EmbedBuilder()
            .setColor(config.embedColor)
            .setTitle('📊 Bot Statistics')
            .setThumbnail(interaction.client.user.displayAvatarURL({ dynamic: true }))
            .addFields(
                {
                    name: '🏢 Servers',
                    value: `${interaction.client.guilds.cache.size}`,
                    inline: true
                },
                {
                    name: '👥 Total Users',
                    value: `${totalUsers.toLocaleString()}`,
                    inline: true
                },
                {
                    name: '📈 Tracked Guilds',
                    value: `${totalGuilds}`,
                    inline: true
                },
                {
                    name: '⏱️ Uptime',
                    value: uptimeString,
                    inline: true
                },
                {
                    name: '🔧 Memory Usage',
                    value: `${Math.round(process.memoryUsage().heapUsed / 1024 / 1024)}MB`,
                    inline: true
                },
                {
                    name: '📡 Ping',
                    value: `${interaction.client.ws.ping}ms`,
                    inline: true
                },
                {
                    name: '👑 Bot Owner',
                    value: `${ownerName}`,
                    inline: false
                }
            )
            .setFooter({
                text: `Made with ❤️ by ${ownerName}`,
                iconURL: interaction.client.user.displayAvatarURL()
            })
            .setTimestamp();
        
        await interaction.reply({ embeds: [embed] });
    }
};