const { GatewayIntentBits, Partials } = require("discord.js");
const express = require("express");
const bodyParser = require("body-parser");
const app = express();
const { default: mongoose } = require("mongoose");
const config = require("./config");
const auth = require("./database/auth");
const Bot = require("./lib/index");
const humanizeDuration = require("humanize-duration");
const ms = require("ms");

new Bot({
  intents: [
    GatewayIntentBits.DirectMessages,
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
  ],
  partials: [Partials.Channel],
});

app.use(bodyParser.json());

function getCallerIP(req) {
  //get ip from req
  let ip = req.headers["x-forwarded-for"] || req.connection.remoteAddress;
  //if ip is an array, get first element
  if (ip.substr(0, 7) == "::ffff:") {
    ip = ip.substr(7);
  }
  return ip;
}

app.post("/login", async (req, res) => {
  let ip = getCallerIP(req);

  if (!req?.body?.key) {
    return res.status(401).json({ message: "Unauthorised" });
  }

  const { body } = req;

  let data = await auth.findOne({ _id: body.key });

  if (!data) return res.status(401).json({ message: "Unauthorised" });

  if (!body?.hwid) return res.status(400).json({ message: "MISSING_HWID" });

  if (data?.endsIn < Date.now() && data?.lifetime === false)
    return res.status(204).json({ message: "LICENSE_EXPIRED" });

  if (data?.used === false || !data?.hwid) {
    data.used = true;
    data.hwid = body.hwid;
    data.ip = ip || null;
    await data.save();

    return res.status(200).json({
      message: humanizeDuration(data.endsIn - Date.now(), {
        units: ["d", "h", "m"],
        round: true,
      }),
    });
  }

  if (data?.hwid !== body?.hwid)
    return res.status(400).json({ message: "BUY_FROM_AUTHORIZED_SOURCE" });

  return res.status(200).json({
    message: humanizeDuration(data.endsIn - Date.now(), {
      units: ["d", "h", "m"],
      round: true,
    }),
  });
});

app.listen(80, () => {
  console.log("[MESSAGE]: App ready at port:", 80);

  (async () => {
    await mongoose
      .connect(config.mongo_uri, {
        useNewUrlParser: true,
        useUnifiedTopology: true,
      })
      .then(() => console.log(`[DATABASE]: Connected.`))
      .catch((err) => console.log(`[ERROR]: Failed to connect database`, err));
  })();
});
