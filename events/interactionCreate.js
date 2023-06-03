const { CommandInteraction } = require("discord.js");
const config = require("../config");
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

      if (!command?.ownerOnly)
        await command
          .run(client, interaction, interaction.options)
          .catch((err) => {
            console.log(`[${interaction.commandName}]: ${err?.message}`);
          });
      else if (
        command?.ownerOnly &&
        config.owners.includes(interaction.user.id)
      )
        await command
          .run(client, interaction, interaction.options)
          .catch((err) => {
            console.log(`[${interaction.commandName}]: ${err?.message}`);
          });
      else
        interaction
          .reply({
            content: `**[ERROR]**: You cannot use this command.`,
          })
          .catch(() => {});
    }
  } catch (err) {
    console.log(err?.message);
  }
};
