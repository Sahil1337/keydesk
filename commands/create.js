const { SlashCommandBuilder, EmbedBuilder } = require("@discordjs/builders");
const {
  CommandInteraction,
  CommandInteractionOptionResolver,
} = require("discord.js");
const config = require("../config");
const Bot = require("../lib");
const ms = require("ms");
const { default: mongoose } = require("mongoose");
const auth = require("../database/auth");
const humanizeDuration = require("humanize-duration");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("create")
    .setDescription("Creates key.")
    .addStringOption((option) =>
      option.setName("time").setDescription("Time UwU.").setRequired(true)
    )
    .addStringOption((option) =>
      option.setName("key").setDescription("key.").setRequired(false)
    )
    .addUserOption((option) =>
      option.setName("user").setDescription("User").setRequired(false)
    ),
  /**
   * @param { Bot } client
   * @param { CommandInteraction } interaction
   * @param { CommandInteractionOptionResolver } options
   */
  async run(client, interaction, options) {
    await interaction.deferReply({ ephemeral: true }).catch(() => {});

    let time = options.getString("time");

    let key =
      options.getString("key")?.toString() ||
      new mongoose.Types.ObjectId()?._id;

    let user = options?.getUser("user") || null;

    if (isNaN(ms(time)) && time !== "lifetime")
      return await interaction.editReply({
        content: `[ERROR]: Please enter valid time.`,
      });

    let error = null;

    await auth
      .create({
        _id: key,
        lifetime: time?.toLowerCase() === "lifetime" ? true : false,
        endsIn:
          time?.toLowerCase() === "lifetime"
            ? Date.now() + ms("3y")
            : Date.now() + ms(time),
        hwid: null,
        used: false,
      })
      .catch((err) => (error = err?.message));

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

    let uError = null;

    if (user) {
      await user
        .send({
          embeds: [
            new EmbedBuilder()
              .setAuthor({
                name: client.user.username,
                iconURL: client.user.avatarURL({ dynamic: true }),
              })
              .setDescription(
                `**Here's your key**: \`\`\`${key}\`\`\`\n **Duration:** \`\`\`${
                  time === "lifetime"
                    ? "Lifetime."
                    : humanizeDuration(ms(time), {
                        units: ["d", "h", "m", "s"],
                      })
                }\`\`\``
              )
              .setColor([225, 0, 225]),
          ],
        })
        .catch((err) => (uError = err?.message));
    }

    return await interaction.editReply({
      embeds: [
        new EmbedBuilder()
          .setDescription("**Created a new key**.")
          .setFooter({
            text: uError ? `ERROR: ` + uError : client.user.username,
            iconURL: client.user.avatarURL({ dynamic: true }),
          })
          .addFields(
            {
              name: "Key",
              value: `\`\`\`${key}\`\`\``,
              inline: true,
            },
            {
              name: "Ends in",
              value: `\`\`\`${
                time === "lifetime"
                  ? "Never! [Lifetime]"
                  : humanizeDuration(ms(time), {
                      units: ["d", "h", "m", "s"],
                    })
              }\`\`\``,
              inline: true,
            }
          )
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
