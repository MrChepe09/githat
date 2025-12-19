const fs = require('fs');
const path = require('path');

function getGitDir() {
  let dir = process.cwd();

  while (dir !== '/') {
    const gitPath = path.join(dir, '.git');
    if (fs.existsSync(gitPath)) return gitPath;
    dir = path.dirname(dir);
  }

  throw new Error('Not inside a git repository');
}

function getRepoConfigPath() {
  return path.join(getGitDir(), 'githat.json');
}

function saveRepoConfig(data) {
  const file = getRepoConfigPath();
  fs.writeFileSync(file, JSON.stringify(data, null, 2));
}

function loadRepoConfig() {
  const file = getRepoConfigPath();
  if (!fs.existsSync(file)) return null;
  return JSON.parse(fs.readFileSync(file));
}

module.exports = {
  saveRepoConfig,
  loadRepoConfig
};
