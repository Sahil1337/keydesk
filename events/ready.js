const Bot = require("../lib");
const { REST } = require("@discordjs/rest");
const { Routes } = require("discord-api-types/v9");
const config = require("../config");

/**
 *
 * @param { Bot } client
 */
module.exports = async (client) => {
  console.log(`[INFO]: Gateway connected: ${client.user.tag}.`);

  const rest = new REST({ version: "9" }).setToken(config.token);

  (async () => {
    try {
      await rest.put(Routes.applicationCommands(client.user.id), {
        body: client.commands.map((c) => c.data.toJSON()),
      });

      console.log(`[DEPLOYED]: Slash commands.`);
    } catch (error) {
      console.log(error);
    }
  })();
};
