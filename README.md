# MinecraftBot

A Minecraft bot built with Mineflayer that can walk, climb, and navigate to players.

## Features

- **Walking Skill**: Bot can pathfind and walk to players
- **Climbing Ability**: Bot can climb ladders and navigate terrain with elevation changes
- **Chat Commands**: Interact with the bot through in-game chat

## Installation

```bash
npm install
```

## Usage

```bash
node bot.js
```

## Chat Commands

Once the bot is connected to the server, you can use these commands:

- `Hi` - The bot will greet you
- `come` or `come here` - The bot will walk/climb to your location
- `stop` - The bot will stop moving

## How It Works

The bot uses the `mineflayer-pathfinder` plugin to:
- Calculate paths to player positions
- Navigate around obstacles
- Climb ladders and handle elevation changes
- Jump over gaps and obstacles

The bot will announce when it has reached you with "I have arrived!"

## Configuration

Edit `bot.js` to change:
- Server host and port
- Bot username
- Movement settings (digging, scaffolding, etc.)

## Dependencies

- `mineflayer` - Core Minecraft bot framework
- `mineflayer-pathfinder` - Pathfinding and movement plugin
