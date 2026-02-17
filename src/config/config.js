module.exports = {
    // Bot configuration
    token: process.env.DISCORD_TOKEN || 'YOUR_BOT_TOKEN_HERE',
    clientId: process.env.CLIENT_ID || 'YOUR_CLIENT_ID_HERE',
    ownerId: process.env.OWNER_ID || 'YOUR_USER_ID_HERE',
    
    // XP system configuration
    xp: {
        minXp: 15,          // Minimum XP per message
        maxXp: 25,          // Maximum XP per message
        cooldown: 60000,    // Cooldown between XP gains (1 minute)
        xpPerLevel: 100     // Base XP required for first level
    },
    
    // Bot settings
    embedColor: '#5865F2',
    successColor: '#57F287',
    errorColor: '#ED4245',
    warningColor: '#FEE75C'
};