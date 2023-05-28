const { SlashCommandBuilder } = require("@discordjs/builders");
const {
  CommandInteraction,
  CommandInteractionOptionResolver,
} = require("discord.js");
const config = require("../config");
const Bot = require("../lib");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("random")
    .setDescription("Random command."),
  /**
   * @param { Bot } client
   * @param { CommandInteraction } interaction
   * @param { CommandInteractionOptionResolver } options
   */
  async run(client, interaction, options) {
    await interaction.deferReply({ ephemeral: false }).catch(() => {});
    await interaction.editReply({ content: "STATUS: `Working`." });
  },
  ownerOnly: true,
};
