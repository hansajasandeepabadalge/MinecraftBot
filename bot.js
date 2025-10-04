const mineflayer = require('mineflayer')
const { pathfinder, Movements, goals } = require('mineflayer-pathfinder')

const bot = mineflayer.createBot({
  host: 'apigay.abrdns.com', 
  port: 25130,
  username: 'Bot',
})

bot.loadPlugin(pathfinder)

bot.once('spawn', () => {
  const defaultMove = new Movements(bot)

  bot.on('chat', (username, message) => {
    if (username === bot.username) return

    if (message === 'Hi') {
      bot.chat("HI " + username)
    }
  })
})