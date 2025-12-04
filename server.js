// server.js
const express = require("express");
const { createProxyMiddleware } = require("http-proxy-middleware");

const app = express();
const PORT = process.env.PORT || 3000;

// Set this in Render env vars
const AGENT_ID = process.env.CHATBASE_AGENT_ID;

const chatbaseProxy = createProxyMiddleware({
  target: "https://chatbase.co",
  changeOrigin: true,
  pathRewrite: {
    "^/help": `/${AGENT_ID}/help`,
  },
  proxyTimeout: 5000,
});

app.use("/help", chatbaseProxy);

app.get("/", (req, res) => {
  res.send("Chatbase Help Proxy is running. Try /help");
});

app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
