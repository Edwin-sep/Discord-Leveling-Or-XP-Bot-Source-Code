const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const config = require('../config/config');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('report')
        .setDescription('Report a bug or issue to the bot owner')
        .addStringOption(option =>
            option.setName('description')
                .setDescription('Describe the bug or issue')
                .setRequired(true)
                .setMaxLength(1000)
        ),
    async execute(interaction) {
        const description = interaction.options.getString('description');
        
        try {
            // Get bot owner
            const owner = await interaction.client.users.fetch(config.ownerId);
            
            const reportEmbed = new EmbedBuilder()
                .setColor(config.warningColor)
                .setTitle('🐛 Bug Report Received')
                .setDescription(description)
                .addFields(
                    {
                        name: '👤 Reporter',
                        value: `${interaction.user.tag} (${interaction.user.id})`,
                        inline: true
                    },
                    {
                        name: '🏢 Server',
                        value: `${interaction.guild.name} (${interaction.guild.id})`,
                        inline: true
                    },
                    {
                        name: '📅 Reported At',
                        value: `<t:${Math.floor(Date.now() / 1000)}:F>`,
                        inline: false
                    }
                )
                .setThumbnail(interaction.user.displayAvatarURL({ dynamic: true }))
                .setFooter({
                    text: 'Bug Report System',
                    iconURL: interaction.client.user.displayAvatarURL()
                })
                .setTimestamp();
            
            await owner.send({ embeds: [reportEmbed] });
            
            const confirmEmbed = new EmbedBuilder()
                .setColor(config.successColor)
                .setTitle('✅ Report Submitted')
                .setDescription('Your bug report has been successfully sent to the bot owner. Thank you for helping improve the bot!')
                .setFooter({
                    text: 'We appreciate your feedback!',
                    iconURL: interaction.client.user.displayAvatarURL()
                });
            
            await interaction.reply({ embeds: [confirmEmbed], ephemeral: true });
            
        } catch (error) {
            console.error('Error sending bug report:', error);
            
            const errorEmbed = new EmbedBuilder()
                .setColor(config.errorColor)
                .setTitle('❌ Report Failed')
                .setDescription('Sorry, there was an error sending your report. Please try again later or contact the bot owner directly.');
            
            await interaction.reply({ embeds: [errorEmbed], ephemeral: true });
        }
    }
};