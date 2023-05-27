const { GatewayIntentBits, Partials } = require("discord.js");
const Bot = require("./lib/index");

new Bot({
  intents: [
    GatewayIntentBits.DirectMessages,
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
  ],
  partials: [Partials.Channel],
});
