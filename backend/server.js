const path = require("path");
const express = require("express");
require("dotenv").config({ path: path.join(__dirname, "..", ".env"), quiet: true });

const SITES = ["zaiqedar-zaan", "special-zaan"];
const SITE = SITES.includes(process.env.SITE) ? process.env.SITE : "zaiqedar-zaan";
const PORT = Number(process.env.PORT) || 3000;

const app = express();

app.disable("x-powered-by");
app.use(express.static(path.join(__dirname, "..", SITE)));

app.listen(PORT, () => {
  console.log("Serving " + SITE + " on http://localhost:" + PORT);
  console.log("API key loaded: " + (process.env.ANTHROPIC_API_KEY ? "yes" : "no"));
});
