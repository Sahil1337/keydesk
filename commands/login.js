const { SlashCommandBuilder } = require("@discordjs/builders");
const {
  CommandInteraction,
  CommandInteractionOptionResolver,
} = require("discord.js");
const config = require("../config");
const Bot = require("../lib");
const { execSync } = require("child_process");
const { default: fetch } = require("node-fetch");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("login")
    .addStringOption((option) =>
      option.setName("key").setDescription("key.").setRequired(true)
    )
    .setDescription("Random command."),
  /**
   * @param { Bot } client
   * @param { CommandInteraction } interaction
   * @param { CommandInteractionOptionResolver } options
   */
  async run(client, interaction, options) {
    await interaction.deferReply({ ephemeral: false }).catch(() => {});
    let key = options.getString("key")?.toString();

    const hwid = execSync('wmic useraccount where name="%username%" get sid')
      .toString("utf-8")
      ?.split("\n")[1]
      .trim();

    let login = await fetch("http://localhost/login", {
      method: "POST",
      body: JSON.stringify({
        key,
        hwid,
      }),
      headers: {
        "Content-Type": "application/json",
      },
    }).then(async (res) => await res.json());

    await interaction.editReply({
      content: `[CODE]: ${login.code} \n[MESSAGE]: ${
        login?.message
      } \n[EXTRA]: ${login?.endsIn ? login?.endsIn : "None"}`,
    });
  },
  ownerOnly: true,
};
