const { CommandInteraction } = require("discord.js");
const Bot = require("../lib");

/**
 *
 * @param { Bot } client
 * @param { CommandInteraction } interaction
 */
module.exports = async (client, interaction) => {
  try {
    if (interaction.isCommand()) {
      let command = client.commands.get(interaction.commandName);
      if (!command) return;

      await command
        .run(client, interaction, interaction.options)
        .catch((err) => {
          console.log(`[${interaction.commandName}]: ${err?.message}`);
        });
    }
  } catch (err) {
    console.log(err?.message);
  }
};
