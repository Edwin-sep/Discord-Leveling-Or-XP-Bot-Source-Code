const { Client, GatewayIntentBits, Collection, Events, ActivityType } = require('discord.js');
const { loadCommands } = require('./utils/commandLoader');
const { loadEvents } = require('./utils/eventLoader');
const { initializeData } = require('./utils/dataManager');
const config = require('./config/config');

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent,
        GatewayIntentBits.GuildMembers
    ]
});

// Initialize collections
client.commands = new Collection();
client.cooldowns = new Collection();

// Initialize data storage
initializeData();

// Load commands and events
loadCommands(client);
loadEvents(client);

// Bot ready event
client.once(Events.ClientReady, () => {
    console.log(`✅ ${client.user.tag} is now online!`);
    console.log(`📊 Serving ${client.guilds.cache.size} servers`);
    
    // Set bot activity
    client.user.setActivity({
        name: `XP System | /help`,
        type: ActivityType.Watching
    });
});

// Error handling
process.on('unhandledRejection', error => {
    console.error('Unhandled promise rejection:', error);
});

process.on('uncaughtException', error => {
    console.error('Uncaught exception:', error);
    process.exit(1);
});

// Login with token
client.login(config.token);