const fs = require("fs");
const path = require("path");
const { GITHAT_DIR, CONFIG_PATH } = require("../utils/paths");

function ensureConfig() {
  if (!fs.existsSync(GITHAT_DIR)) {
    fs.mkdirSync(GITHAT_DIR, { recursive: true });
  }
  
  if (!fs.existsSync(CONFIG_PATH)) {
    // writeFileSync takes (path, data[, options])
    // Ensure JSON.stringify's spacing args are passed to it, not to writeFileSync
    fs.writeFileSync(
      CONFIG_PATH,
      JSON.stringify({ accounts: {} }, null, 2)
    );
  }
}

function readConfig() {
    ensureConfig();
    try {
        return JSON.parse(fs.readFileSync(CONFIG_PATH, "utf-8"));
    } catch (err) {
        // If the config file is missing/corrupted, recreate a sane default
        const defaultConfig = { accounts: {} };
        writeConfig(defaultConfig);
        return defaultConfig;
    }
}

function writeConfig(config) {
    ensureConfig();
    fs.writeFileSync(CONFIG_PATH, JSON.stringify(config, null, 2));
}

module.exports = {
    readConfig,
    writeConfig,
};