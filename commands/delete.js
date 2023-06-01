const { SlashCommandBuilder, EmbedBuilder } = require("@discordjs/builders");
const {
  CommandInteraction,
  CommandInteractionOptionResolver,
} = require("discord.js");
const config = require("../config");
const auth = require("../database/auth");
const Bot = require("../lib");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("delete")
    .setDescription("Deletes a key.")
    .addStringOption((option) =>
      option.setName("key").setDescription("key.").setRequired(true)
    ),
  /**
   * @param { Bot } client
   * @param { CommandInteraction } interaction
   * @param { CommandInteractionOptionResolver } options
   */
  async run(client, interaction, options) {
    await interaction.deferReply({ ephemeral: true }).catch(() => {});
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

    let error = null;

    await auth.findByIdAndDelete(key).catch((err) => (error = err?.message));

    if (error)
      return await interaction.editReply({
        embeds: [
          new EmbedBuilder()
            .setDescription("An error occured \n" + error)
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

    return await interaction.editReply({
      embeds: [
        new EmbedBuilder()
          .setDescription("**Deleted a key**.")
          .setFooter({
            text: client.user.username,
            iconURL: client.user.avatarURL({ dynamic: true }),
          })
          .addFields({
            name: "Key",
            value: `\`\`\`${key}\`\`\``,
            inline: true,
          })
          .setColor([255, 0, 255])
          .setAuthor({
            name: interaction.user.username,
            iconURL: interaction.user.avatarURL({ dynamic: true }),
          }),
      ],
    });
  },
  ownerOnly: true,
};
