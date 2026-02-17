# Discord XP Bot

A comprehensive Discord bot with an XP/leveling system, administrative controls, and user engagement features.

## Features

### 🎯 XP System
- Earn 15-25 XP per message with a 1-minute cooldown
- Automatic level calculation based on total XP
- DM notifications on level up
- Persistent data storage across bot restarts

### 📊 User Commands
- `/rank` - Check your or another user's rank and XP
- `/leaderboard` - View the server's XP leaderboard
- `/help` - Get help and information about commands
- `/invite` - Get the bot's invite link
- `/stats` - View comprehensive bot statistics
- `/report` - Report bugs directly to the bot owner

### ⚡ Admin Commands
- `/setxp` - Set a user's total XP (Admin only)
- `/setlevel` - Set a user's level (Admin only) 
- `/addxp` - Add XP to a user (Admin only)
- `/addlevel` - Add levels to a user (Admin only)

## Setup Instructions

### 1. Prerequisites
- Node.js v16.9.0 or higher
- A Discord application and bot token

### 2. Bot Setup
1. Go to [Discord Developer Portal](https://discord.com/developers/applications)
2. Create a new application
3. Go to the "Bot" section and create a bot
4. Copy the bot token
5. In the "General Information" section, copy the Application ID (Client ID)
6. Get your Discord User ID (enable Developer Mode, right-click your profile)

### 3. Installation
1. Clone/download this project
2. Run `npm install` to install dependencies
3. Copy `.env.example` to `.env`
4. Fill in your bot credentials in the `.env` file
5. Run `node src/deploy-commands.js` to register slash commands
6. Run `npm start` to start the bot

### 4. Invite the Bot
Use the `/invite` command or manually create an invite link with these permissions:
- Read Messages
- Send Messages  
- Use Slash Commands
- Embed Links
- Read Message History

## Configuration

Edit `src/config/config.js` to customize:
- XP gain amounts (min/max per message)
- Cooldown duration between XP gains
- Embed colors
- XP required per level

## Data Storage

User data is stored in `src/data/users.json` with the following structure:
```json
{
  "guildId": {
    "userId": {
      "xp": 50,
      "level": 2,
      "totalXp": 250,
      "lastMessage": 1640995200000
    }
  }
}
```

## Commands Overview

| Command | Description | Permissions |
|---------|-------------|------------|
| `/rank` | Check user rank and XP | Everyone |
| `/leaderboard` | Server XP leaderboard | Everyone |
| `/help` | Bot help and info | Everyone |
| `/invite` | Bot invite link | Everyone |
| `/stats` | Bot statistics | Everyone |
| `/report` | Report bugs to owner | Everyone |
| `/setxp` | Set user's total XP | Administrator |
| `/setlevel` | Set user's level | Administrator |
| `/addxp` | Add XP to user | Administrator |
| `/addlevel` | Add levels to user | Administrator |

## Support

Use the `/report` command to report bugs or issues directly to the bot owner.

## License

This project is licensed under the MIT License.
