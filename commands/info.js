const { SlashCommandBuilder, EmbedBuilder } = require("@discordjs/builders");
const {
  CommandInteraction,
  CommandInteractionOptionResolver,
} = require("discord.js");
const config = require("../config");
const auth = require("../database/auth");
const Bot = require("../lib");
const humanizeDuration = require("humanize-duration");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("info")
    .setDescription("Provides information about a key.")
    .addStringOption((option) =>
      option.setName("key").setDescription("key.").setRequired(true)
    ),
  /**
   * @param { Bot } client
   * @param { CommandInteraction } interaction
   * @param { CommandInteractionOptionResolver } options
   */
  async run(client, interaction, options) {
    await interaction.deferReply({ ephemeral: false }).catch(() => {});

    let key = options.getString("key")?.toString();

    let data = await auth.findById(key);

    if (!data)
      return await interaction.editReply({
        embeds: [
          new EmbedBuilder()
            .setDescription("Key not found.")
            .setFooter({
              text: client.user.username,
              iconURL: client.user.avatarURL({ dynamic: true }),
            })
            .setColor([255, 0, 0])
            .setAuthor({
              name: interaction.user.username,
              iconURL: interaction.user.avatarURL({ dynamic: true }),
            }),
        ],
      });

    await interaction.editReply({
      embeds: [
        new EmbedBuilder()
          .setColor([255, 0, 255])
          .setDescription("Fetched information about key.")
          .addFields(
            {
              name: "Ends in",
              value: `\`\`\`${
                data?.endsIn === "lifetime"
                  ? "Never! [Lifetime]"
                  : humanizeDuration(data?.endsIn - Date.now(), {
                      units: ["d", "h", "m", "s"],
                    })
              }\`\`\``,
              inline: true,
            },
            {
              name: "Device hwid",
              value: `${data?.hwid ? data?.hwid : "None!"}`,
              inline: true,
            },
            {
              name: "Used",
              value: `${data?.used === true ? "Yes!" : "No!"}`,
            }
          )
          .setAuthor({
            name: interaction.user.username,
            iconURL: interaction.user.avatarURL({ dynamic: true }),
          }),
      ],
    });
  },
  ownerOnly: true,
};
