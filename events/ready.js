const Bot = require("../lib");

/**
 *
 * @param { Bot } client
 */
module.exports = async (client) => {
  console.log(`[INFO]: Gateway connected: ${client.user.tag}.`);
};
