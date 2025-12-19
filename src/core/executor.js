const { spawn } = require('child_process');
const fs = require("fs");
const os = require("os");
const path = require("path");
const { decrypt } = require('../utils/crypto');

function createAskPass(token) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "githat-"));
  const file = path.join(dir, "askpass.sh");

  fs.writeFileSync(
    file,
    `#!/bin/sh
echo "$GIT_PASSWORD"
`,
    { mode: 0o700 }
  );

  return { dir, file };
}

function injectTokenIntoUrl(url, token) {
  if (!token) return url;
  if (!url.startsWith("https://")) return url;

  const realToken = decrypt(token);

  return url.replace(
    "https://",
    `https://${realToken}@`
  );
}

function buildGitArgs(command, account) {
  const args = [...command.slice(1)];

  args.unshift(
    "-c", `user.name=${account.name}`,
    "-c", `user.email=${account.email}`,
    "-c", "credential.helper=",
  );

  if (command[1] === "clone" && args[args.length - 1].startsWith("https://")) {
    args[args.length - 1] = injectTokenIntoUrl(
      args[args.length - 1],
      account.token
    );
  }

  return args;
}

function executeGitCommand({ account, command }) {
  const gitArgs = buildGitArgs(command, account);
  const { token, name, email, user } = account;

  const newToken = decrypt(token);

  const { dir, file } = createAskPass(newToken);

  const env = {
    ...process.env,

    // 🔒 Disable all interactive + cached auth
    GIT_TERMINAL_PROMPT: "0",
    GIT_ASKPASS: file,
    GIT_USERNAME: user,
    GIT_PASSWORD: newToken,

    // 🔥 Kill credential helpers
    GIT_CONFIG_NOSYSTEM: "1",
    ...process.env,
  };

  const child = spawn("git", gitArgs, {
    stdio: "inherit",
    env: env,
  });

  child.on("exit", (code) => process.exit(code));
}

module.exports = executeGitCommand;