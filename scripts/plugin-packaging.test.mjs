import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const read = file => readFileSync(join(root, file), 'utf8');
const json = file => JSON.parse(read(file));
const readme = read('README.md');
const version = json('package.json').version;

for (const host of ['codex', 'claude']) {
  test(host + ' marketplace installs the canonical Asterframe skill', () => {
    const market = json(host === 'codex' ? '.agents/plugins/marketplace.json' : '.claude-plugin/marketplace.json');
    assert.equal(market.plugins.length, 1);
    const [entry] = market.plugins;
    const source = host === 'codex' ? entry.source.path : entry.source;
    if (host === 'codex') assert.equal(entry.source.source, 'local');
    const manifest = json(join(source, '.' + host + '-plugin/plugin.json'));
    assert.equal(entry.name, 'asterframe');
    assert.equal(manifest.name, entry.name);
    assert.equal(manifest.version, version);
    const skillDir = join(source, manifest.skills, host === 'codex' ? 'asterframe' : '.');
    const canonical = join(root, 'SKILL.md');
    if (host === 'claude') {
      assert.equal(resolve(root, skillDir, 'SKILL.md'), canonical);
    } else {
      const adapter = read(join(skillDir, 'SKILL.md'));
      const delegate = /\[Asterframe skill\]\(([^)]+)\)/.exec(adapter)?.[1];
      assert.ok(delegate, 'Codex entry must delegate to the canonical skill');
      assert.equal(resolve(root, skillDir, delegate), canonical);
      assert.equal(adapter.split('---')[1], read('SKILL.md').split('---')[1]);
      for (const dir of ['.', skillDir]) {
        assert.match(read(join(dir, 'agents/openai.yaml')), /^  allow_implicit_invocation: false$/m);
      }
    }
    assert.ok(readme.includes(host + ' plugin ' + (host === 'codex' ? 'add ' : 'install ') + entry.name + '@' + market.name));
  });
}
