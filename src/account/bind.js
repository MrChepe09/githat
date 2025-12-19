const { saveRepoConfig } = require("../utils/repo");
const { readConfig } = require("../store/config");

module.exports = (accountName) => {
  const config = readConfig();
  const accounts = config.accounts;

  if (!accounts[accountName]) {
    console.error(`❌ Account '${accountName}' does not exist`);
    process.exit(1);
  }

  try {
    saveRepoConfig({ account: accountName });
    console.log(`🔗 Repository bound to '${accountName}'`);
  } catch (err) {
    console.error("❌ Not inside a git repository");
    process.exit(1);
  }
};
