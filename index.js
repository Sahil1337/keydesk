const { GatewayIntentBits, Partials } = require("discord.js");
const { default: mongoose } = require("mongoose");
const config = require("./config");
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

mongoose
  .connect(config.mongo_uri, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log(`[DATABASE]: Connected.`))
  .catch((err) => console.log(`[ERROR]: Failed to connect database`, err));
