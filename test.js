const fetch = require("node-fetch");
const config = require("./config");

const fetchData = async (host) => {
  const res = await fetch(`${host}/api/panel/login`, {
    method: "POST",
    body: JSON.stringify({ name: "testing", secret: "testbr" }),
    headers: {
      "Content-type": "application/json",
    },
  });
  return res.json();
};

(async () => {
  try {
    console.log(await fetchData("http://localhost"));
  } catch (err) {
    console.log(err.message);
  }
})();
