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
  defaultMove.canDig = false
  defaultMove.allow1by1towers = false
  defaultMove.scaffoldingBlocks = []

  bot.on('chat', (username, message) => {
    if (username === bot.username) return

    if (message === 'Hi') {
      bot.chat("HI " + username)
    }

    if (message === 'come' || message === 'come here') {
      const player = bot.players[username]
      if (!player || !player.entity) {
        bot.chat(`Sorry ${username}, I can't see you!`)
        return
      }

      const target = player.entity
      bot.pathfinder.setMovements(defaultMove)
      bot.pathfinder.setGoal(new goals.GoalNear(target.position.x, target.position.y, target.position.z, 1))
      bot.chat(`Coming to you, ${username}!`)
    }

    if (message === 'stop') {
      bot.pathfinder.setGoal(null)
      bot.chat('Stopped!')
    }
  })

  bot.on('goal_reached', () => {
    bot.chat('I have arrived!')
  })
})