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

async function log(type, payload) {
  if (!config?.logs[type]) return false;

  await fetch(config.logs[type], {
    method: "post",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  }).catch((err) => {
    console.log(err);
  });

  return true;
}

app.use(bodyParser.json());

app.post("/api/autobuy", async (req, res) => {
  if (!req.headers) return res.status(401).json({ message: "Unauthorized" });
  if (
    !req.headers.authorization ||
    req.headers.authorization !== config.autobuy_secret
  )
    return res.status(401).json({ message: "Unauthorized" });

  if (!req?.body || !req?.body?.type)
    return res.status(400).json({ message: "Bad request." });

  let key = new mongoose.Types.ObjectId();
  let time = 0;
  let lifetime = false;

  switch (req?.body?.type) {
    case "daily":
      time = Date.now() + ms("1d");
      break;

    case "weekly":
      time = Date.now() + ms("7d");
      break;

    case "monthly":
      time = Date.now() + ms("31d");
      break;

    case "lifetime":
      lifetime = true;
      time = Date.now() + ms("3y");
      break;
  }

  let response = await fetch("http://localhost/api/create", {
    headers: {
      "content-type": "application/json",
      authorization: config?.secret,
    },
    method: "POST",
    body: JSON.stringify({
      key: key?._id,
      endsIn: time,
      lifetime: lifetime,
    }),
  });

  let json = JSON?.parse(await response?.json());

  if (!json?._id)
    return res.status(400).json({ message: "INVALID_RESPONSE_RECIEVED" });

  return res.status(200).json(json?._id);
});

app.post("/api/panel/login", async (req, res) => {
  if (!req?.body || !req?.body?.name || !req?.body?.secret) {
    return res.status(401).json({ message: "Unauthorised" });
  }

  const secret = req?.body?.secret;
  const name = req?.body?.name;

  let data = config?.panels?.find(
    (x) => x?.name === name && x?.secret === secret
  );

  if (!data) return res.status(401).json({ message: "Unauthorised" });

  return res.status(200).json({ message: `Logged in as ${data?.name}` });
});

app.post("/api/admin/login", async (req, res) => {
  if (!req.headers) return res.status(401).json({ message: "Unauthorized" });
  if (!req.headers.authorization)
    return res.status(401).json({ message: "Unauthorized" });

  if (req.headers.authorization === config.secret)
    return res.status(200).json({ message: "LOGGED_IN" });
  else return res.status(401).json({ message: "Unauthorized" });
});

app.post("/api/deletekey", async (req, res) => {
  if (!req.headers) return res.status(401).json({ message: "Unauthorized" });
  if (!req.headers.authorization || req.headers.authorization !== config.secret)
    return res.status(401).json({ message: "Unauthorized" });

  if (!req?.body?.key) return res.status(400).json({ message: "INVALID_KEY" });
  let data = await auth.findById(req?.body?.key);
  if (!data) return res.status(400).json({ message: "INVALID_KEY" });

  await auth.findByIdAndDelete(req?.body?.key);

  return res.status(200).json({ message: "SUCCESS" });
});

app.post("/api/resethwid", async (req, res) => {
  if (!req.headers) return res.status(401).json({ message: "Unauthorized" });
  if (!req.headers.authorization || req.headers.authorization !== config.secret)
    return res.status(401).json({ message: "Unauthorized" });

  if (!req?.body?.key) return res.status(400).json({ message: "INVALID_KEY" });
  let data = await auth.findById(req?.body?.key);

  if (!data) return res.status(400).json({ message: "INVALID_KEY" });

  data.hwid = null;
  await data.save();

  return res.status(200).json({ message: "SUCCESS" });
});

app.get("/api/admin/keys", async (req, res) => {
  if (!req.headers) return res.status(401).json({ message: "Unauthorized" });
  if (!req.headers.authorization || req.headers.authorization !== config.secret)
    return res.status(401).json({ message: "Unauthorized" });

  let data = await auth.find({});
  if (!data?.length) return res.status(200).json({ message: [] });

  return res.status(200).json({ message: data });
});

app.post("/api/keyinfo", async (req, res) => {
  if (!req?.body?.key) return res.status(400).json({ message: "INVALID_KEY" });
  let data = await auth.findById(req.body.key);
  if (!data) return res.status(400).json({ message: "INVALID_KEY" });
  return res.status(200).json(data);
});

app.post("/api/create", async (req, res) => {
  if (
    !req?.headers?.authorization ||
    req?.headers?.authorization !== config.secret
  )
    return res.status(401).status({ message: "Unauthorized." });

  if (!req?.body?._id)
    return res.status(400).json({ message: "INVALID_PAYLOAD" });

  if (!req?.body?.time || req?.body?.lifetime === true)
    req.body.time = Date.now() + ms("3y");

  let error = null;

  const { body } = req;

  let created = await auth
    .create({
      _id: req?.body?._id,
      endsIn: req?.body?.endsIn,
      lifetime: req?.body?.lifetime,
      hwid: null,
      used: false,
      ip: null,
    })
    .catch((err) => (error = err?.message));

  if (error && error?.includes("dup"))
    return res.status(409).json({ message: "DUPLICATE_KEY" });
  if (error) return res.status(409).json({ message: "ERROR", error });

  await log("create", {
    content: `**Created a key**! \n[**KEY**]: \`\`\`${
      body?._id
    }\`\`\` \n[**NAME**]: \`\`\`${
      body?.name ? body?.name : "None!"
    }\`\`\` \n[**NOTE**]: \`\`\`${
      body?.note ? body?.note : "None!"
    }\`\`\`\n--------------------------------------`,
  });

  return res.status(200).json(JSON.stringify(created));
});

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

app.use("/", express.static("./SAAS-Dash-master/out"));

const paths = ["admin.html", "admin/create.html", "admin/manage.html"];

for (let path of paths) {
  app.get("/" + path.split(".")[0], (req, res) => {
    res.sendFile(__dirname + "/SAAS-Dash-master/out/" + path);
  });
}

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
