import { constants, copyFileSync, lstatSync, readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const usage = [
  'node scripts/setup.mjs                 Initialize missing project files',
  'node scripts/setup.mjs --plan          Report file states without reading local settings or writing files',
  'node scripts/setup.mjs --print-config  Print the project-specific TOML snippet',
  'node scripts/setup.mjs --help          Show this help',
].join('\n');

const args = process.argv.slice(2);
const option = args[0];
if (args.length > 1 || (args.length && !['--print-config', '--plan', '--help', '-h'].includes(option))) {
  console.error(usage);
  process.exit(2);
}
if (option === '--help' || option === '-h') {
  console.log(usage);
  process.exit(0);
}

const local = name => new URL('../' + name, import.meta.url);
const helper = local('.codex/cloudbat-headers.mjs');
const config = local('.codex/config.toml');
const env = local('.env');
const template = local('.env.example');
const command = 'node "' + fileURLToPath(helper).replaceAll('\\', '/') + '"';
const content = [
  '[mcp_servers.saas]',
  'url = "https://ai.telrobot.top/cli/mcp"',
  'http_headers_helper = ' + JSON.stringify(command),
  '',
].join('\n');

function kind(location) {
  const info = lstatSync(location, { throwIfNoEntry: false });
  if (!info) return 'missing';
  if (info.isFile()) return 'file';
  if (info.isDirectory()) return 'directory';
  return 'other';
}

function plan() {
  // Inspect names only. In particular, never read the workspace .env here.
  if (kind(local('.codex')) !== 'directory' || kind(helper) !== 'file') {
    throw new Error('Check the project .codex directory and bundled header helper.');
  }
  const settings = kind(config);
  const credentials = kind(env);
  if (![settings, credentials].every(value => ['file', 'missing'].includes(value))) {
    throw new Error('Review .codex/config.toml and .env. Use regular files in the project directory.');
  }
  if (credentials === 'missing' && kind(template) !== 'file') {
    throw new Error('Restore the blank .env.example template.');
  }
  return {
    schemaVersion: 1, mode: 'plan', network: false, written: false,
    config: settings === 'file' ? 'review' : 'create',
    env: credentials === 'file' ? 'preserve' : 'create-blank',
    credentialsChecked: false, handshake: 'not-tested',
  };
}

function initialize(preview) {
  // Check prerequisites before creating either file.
  if (preview.env === 'create-blank' && !/^YUNFU_MCP_TOKEN=[ \t]*(?:\r?\n)?$/.test(readFileSync(template, 'utf8'))) {
    throw new Error('Restore the blank .env.example template.');
  }
  try {
    writeFileSync(config, content, { flag: 'wx' });
  } catch (error) {
    if (error.code !== 'EEXIST') throw error;
    if (kind(config) !== 'file' || readFileSync(config, 'utf8').replaceAll('\r\n', '\n') !== content) {
      throw new Error('Existing .codex/config.toml differs. Run setup with --print-config and merge the saas entry.');
    }
  }
  if (preview.env === 'create-blank') {
    copyFileSync(template, env, constants.COPYFILE_EXCL);
  }
  console.log('Workspace configured. Set YUNFU_MCP_TOKEN in .env and open a new Codex project chat.');
}

try {
  if (option === '--print-config') process.stdout.write(content);
  else if (option === '--plan') console.log(JSON.stringify(plan(), null, 2));
  else initialize(plan());
} catch (error) {
  console.error(error.code ? 'Setup failed (' + error.code + ').' : error.message);
  process.exitCode = 1;
}
