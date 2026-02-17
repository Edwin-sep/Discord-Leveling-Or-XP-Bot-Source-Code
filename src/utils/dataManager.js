const fs = require('fs');
const path = require('path');

const DATA_DIR = path.join(__dirname, '../data');
const USERS_FILE = path.join(DATA_DIR, 'users.json');

// Initialize data directory and files
function initializeData() {
    if (!fs.existsSync(DATA_DIR)) {
        fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    
    if (!fs.existsSync(USERS_FILE)) {
        saveData({});
    }
}

// Load user data
function loadData() {
    try {
        const data = fs.readFileSync(USERS_FILE, 'utf8');
        return JSON.parse(data);
    } catch (error) {
        console.error('Error loading data:', error);
        return {};
    }
}

// Save user data
function saveData(data) {
    try {
        fs.writeFileSync(USERS_FILE, JSON.stringify(data, null, 2));
    } catch (error) {
        console.error('Error saving data:', error);
    }
}

// Get user data for a specific guild
function getUserData(guildId, userId) {
    const data = loadData();
    if (!data[guildId]) {
        data[guildId] = {};
    }
    if (!data[guildId][userId]) {
        data[guildId][userId] = {
            xp: 0,
            level: 0,
            totalXp: 0,
            lastMessage: 0
        };
    }
    return data[guildId][userId];
}

// Update user data
function updateUserData(guildId, userId, userData) {
    const data = loadData();
    if (!data[guildId]) {
        data[guildId] = {};
    }
    data[guildId][userId] = userData;
    saveData(data);
}

// Get guild leaderboard
function getGuildLeaderboard(guildId, limit = 10) {
    const data = loadData();
    if (!data[guildId]) return [];
    
    return Object.entries(data[guildId])
        .map(([userId, userData]) => ({ userId, ...userData }))
        .sort((a, b) => b.totalXp - a.totalXp)
        .slice(0, limit);
}

// Calculate XP required for next level
function getXpForLevel(level) {
    return Math.floor(100 * Math.pow(1.2, level));
}

// Calculate level from total XP
function getLevelFromXp(totalXp) {
    let level = 0;
    let xpNeeded = 0;
    
    while (totalXp >= xpNeeded) {
        xpNeeded += getXpForLevel(level);
        if (totalXp >= xpNeeded) level++;
    }
    
    return level;
}

module.exports = {
    initializeData,
    loadData,
    saveData,
    getUserData,
    updateUserData,
    getGuildLeaderboard,
    getXpForLevel,
    getLevelFromXp
};