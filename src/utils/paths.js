const os = require("os");
const path = require("path");

const GITHAT_DIR = path.join(os.homedir(), ".githat");
const CONFIG_PATH = path.join(GITHAT_DIR, "config.json");

module.exports = {
  GITHAT_DIR,
  CONFIG_PATH,
};