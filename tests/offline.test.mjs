import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { copyFileSync, existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { basename, dirname, join, resolve } from 'node:path';
import { test } from 'node:test';
import { discovery } from '../scripts/discovery.mjs';

const samples = JSON.parse(readFileSync(new URL('../examples/offline.json', import.meta.url)));
const config = '.codex/config.toml';
const env = '.env';
const other = '# local settings\n[project]\nvalue = 12\n';
const blank = 'YUNFU_MCP_TOKEN=\n';
const preserved = '# keep these local notes\n' + blank;

function project(t) {
  const temp = resolve(tmpdir());
  const root = mkdtempSync(join(temp, '云蝠 MCP '));
  t.after(() => {
    assert.equal(dirname(root), temp);
    assert.ok(basename(root).startsWith('云蝠 MCP '));
    rmSync(root, { recursive: true, force: false });
  });
  const file = name => join(root, name);
  const put = (name, body) => writeFileSync(file(name), body);
  const read = name => existsSync(file(name)) ? readFileSync(file(name), 'utf8') : null;
  mkdirSync(file('.codex'));
  mkdirSync(file('scripts'));
  for (const name of ['scripts/setup.mjs', 'scripts/verify.mjs', 'scripts/discovery.mjs', '.codex/cloudbat-headers.mjs']) {
    copyFileSync(new URL('../' + name, import.meta.url), file(name));
  }
  put('.env.example', blank);
  const run = (script, ...args) => {
    // No inherited credentials or Codex executable. Only exercise verification with a blank/missing key.
    const child = spawnSync(process.execPath, [file('scripts/' + script + '.mjs'), ...args], {
      env: { SystemRoot: process.env.SystemRoot || '', PATH: '' },
      encoding: 'utf8', timeout: 8000, windowsHide: true,
    });
    assert.ifError(child.error);
    return child;
  };
  return { file, put, read, run, setup: (...args) => run('setup', ...args) };
}

for (const [index, sample] of samples.plans.entries()) {
  test('plan ' + sample.id + ' reads only file states and writes nothing', t => {
    const p = project(t);
    if ([1, 2].includes(index)) p.put(config, other);
    if ([1, 3].includes(index)) p.put(env, preserved);
    const before = [p.read(config), p.read(env)];
    const result = p.setup('--plan');
    assert.equal(result.status, 0);
    assert.deepEqual(JSON.parse(result.stdout), sample.expected);
    assert.deepEqual([p.read(config), p.read(env)], before);
    assert.equal(result.stderr, '');
  });
}

test('preview matches the project path and first setup, then CRLF reruns preserve both files', t => {
  const p = project(t);
  const printed = p.setup('--print-config');
  assert.equal(printed.status, 0);
  assert.equal(p.read(config), null);
  assert.equal(p.read(env), null);
  assert.equal(JSON.parse(printed.stdout.split('http_headers_helper = ')[1]),
    'node "' + p.file('.codex/cloudbat-headers.mjs').replaceAll('\\', '/') + '"');
  assert.equal(p.setup().status, 0);
  assert.equal(p.read(config), printed.stdout);
  assert.equal(p.read(env), blank);
  const crlf = printed.stdout.replaceAll('\n', '\r\n');
  p.put(config, crlf);
  p.put(env, preserved);
  assert.equal(p.setup().status, 0);
  assert.equal(p.read(config), crlf);
  assert.equal(p.read(env), preserved);
});

test('existing settings require manual review', t => {
  const p = project(t);
  p.put(config, other);
  const attempt = p.setup();
  assert.equal(attempt.status, 1);
  assert.match(attempt.stderr, /--print-config/);
  assert.equal(p.read(config), other);
  assert.equal(p.read(env), null);
});

test('reject a non-file at the destination before creating config', t => {
  const p = project(t);
  mkdirSync(p.file(env));
  assert.equal(p.setup('--plan').status, 1);
  assert.equal(p.setup().status, 1);
  assert.equal(p.read(config), null);
});

test('only initialize from a blank template', t => {
  const p = project(t);
  p.put('.env.example', 'OTHER_SETTING=example\n');
  assert.equal(p.setup().status, 1);
  assert.equal(p.read(config), null);
  assert.equal(p.read(env), null);
});

test('help and incorrect arguments have no side effects', t => {
  const p = project(t);
  for (const command of ['setup', 'verify']) {
    for (const flag of ['-h', '--help']) {
      const result = p.run(command, flag);
      assert.equal(result.status, 0);
      assert.match(result.stdout, /--help/);
      assert.equal(result.stderr, '');
    }
    for (const invalid of [['--print-configuration'], ['--help', '--plan'], ['--trust-workspace', '--anything']]) {
      const result = p.run(command, ...invalid);
      assert.equal(result.status, 2);
      assert.equal(result.stdout, '');
      assert.doesNotMatch(result.stderr, /Cloudbat/);
    }
  }
  assert.equal(p.read(config), null);
  assert.equal(p.read(env), null);
});

test('missing and empty credentials stop before app-server', t => {
  const p = project(t);
  for (const missing of [true, false]) {
    if (!missing) p.put(env, blank);
    const result = p.run('verify');
    assert.equal(result.status, 1);
    assert.match(result.stderr, /Cloudbat MCP/);
    assert.doesNotMatch(result.stderr, /app-server/);
    assert.equal(result.stdout, '');
  }
});

for (const example of samples.statuses) {
  test('synthetic discovery result ' + example.id, () => {
    assert.deepEqual(discovery(example.input), example.expected);
  });
}
test('ignore unrelated servers and reject ambiguous or malformed results', () => {
  const [server] = samples.statuses.find(row => row.id === 'ready').input.data;
  const unrelated = { ...server, name: 'other' };
  assert.equal(discovery({ data: [unrelated, null, server] }).count, 2);
  for (const data of [null, {}, [server, server], [unrelated], [{ ...server, tools: [] }],
    [{ ...server, serverCapabilities: true }], [{ ...server, tools: { first: null } }]]) {
    assert.equal(discovery({ data }).ready, false);
  }
});
