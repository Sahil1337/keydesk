const { Client, Collection } = require("discord.js");
const config = require("../config");
const setupEvents = require("../utils/events");
const setupCommands = require("../utils/commands");
const { default: fetch } = require("node-fetch");

class Bot extends Client {
  constructor(props) {
    super(props);
    this.init();
  }

  async log(payload) {
    await fetch(config.webhook_url, {
      method: "post",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    }).catch((err) => {
      console.log(err);
    });
    return true;
  }

  init() {
    this.commands = new Collection();
    setupEvents(this);
    setupCommands(this);
    this.login(config.token).catch((err) =>
      console.log(`[DISCONNECTED]: Failed to login:`, err.message)
    );
  }
}

module.exports = Bot;
