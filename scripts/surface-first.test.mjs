import test from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, writeFileSync, rmSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
function call(args, options={}) {
  return spawnSync(process.execPath, args, {cwd: root, encoding:'utf8', ...options});
}
function system(query, ...args) {
  const r = call(['scripts/project-check.mjs','python','tools/uiux/scripts/search.py',query,'--design-system','--json', ...args]);
  assert.equal(r.status, 0, r.stderr);
  return JSON.parse(r.stdout).design_system;
}
const fixtures = [
  ['analytics dashboard', 'operate', /metrics/i],
  ['landing page for an analytics dashboard', 'persuade', /./],
  ['documentation for a checkout workflow', 'read', /answer/i],
  ['photography portfolio', 'experience', /featured work/i],
  ['checkout for art prints', 'operate', /confirmation/i],
  ['editor for landing pages', 'operate', /canvas/i],
  ['лендинг для дашборда', 'persuade', /./],
  ['очередь задач', 'operate', /Work list/],
  ['untitled project', 'unspecified', /user goal/i],
];
for (const [brief, mode, expected] of fixtures) {
  test('design-system CLI: '+brief, () => {
    const s = system(brief);
    assert.equal(s.surface, mode);
    assert.match(s.pattern.sections, expected);
    assert.ok(s.acceptance);
    if (mode !== 'persuade') {
      assert.equal(s.source_identities.landing, null);
      assert.doesNotMatch(s.pattern.sections, /contact sales|client logos|hero/i);
    } else assert.equal(s.surface_source, 'inferred');
  });
}
test('explicit surface overrides inference in the CLI and persisted master', () => {
  const dir = mkdtempSync(join(tmpdir(),'asterframe-surface-'));
  try {
    const s = system('analytics dashboard','--surface','read','--persist','--output-dir',dir,'--project-name','Lab');
    assert.equal(s.surface, 'read');
    assert.equal(s.surface_source, 'explicit');
    assert.match(readFileSync(join(dir,'design-system','lab','MASTER.md'),'utf8'), /Reference trail/);
  } finally { rmSync(dir,{recursive:true,force:true}); }
});
test('a dashboard page override does not inherit its marketing master layout', () => {
  const dir = mkdtempSync(join(tmpdir(),'asterframe-override-'));
  try {
    system('landing page','--persist','--output-dir',dir,'--project-name','Lab','--page','dashboard');
    const master = readFileSync(join(dir,'design-system','lab','MASTER.md'),'utf8');
    const override = readFileSync(join(dir,'design-system','lab','pages','dashboard.md'),'utf8');
    assert.match(master, /persuade/);
    assert.match(override, /Key metrics and trends/);
    assert.doesNotMatch(override, /CTA Placement:/);
  } finally { rmSync(dir,{recursive:true,force:true}); }
});
test('detector distinguishes missing input, clean scans, and partial failures', () => {
  const dir = mkdtempSync(join(tmpdir(),'asterframe-scan-'));
  try {
    const scan = (...targets) => call(['scripts/detect.mjs','--no-config','--json',...targets]);
    const good = join(dir,'sample.css'), absent = join(dir,'absent.css');
    assert.equal(scan(dir).status, 1);
    writeFileSync(good,'body { color: #141414; }');
    assert.equal(scan(good).status,0);
    assert.deepEqual(JSON.parse(scan(good).stdout),[]);
    for (const targets of [[absent],[good,absent]]) {
      const bad = scan(...targets);
      assert.equal(bad.status,1);
      assert.equal(bad.stdout,'');
      assert.match(bad.stderr,/Cannot access target/);
    }
    const piped = call(['scripts/detect.mjs','--json'],{input: JSON.stringify({tool_input:{file_path:absent}})});
    assert.equal(piped.status,1);
    assert.equal(piped.stdout,'');
  } finally { rmSync(dir,{recursive:true,force:true}); }
});
