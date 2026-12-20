// Portable argument-vector invocation; no shell, globs or project installation.
import { readdirSync } from 'node:fs';
import { join } from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));

function collect(directory, accepts) {
  return readdirSync(directory, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name)).flatMap(entry => {
    const file = join(directory, entry.name);
    if (entry.isDirectory()) return collect(file, accepts);
    return entry.isFile() && accepts(file) ? [file] : [];
  });
}

function run(cmd, args) {
  const result = spawnSync(cmd, args, { stdio: 'inherit', cwd: root });
  if (result.error) console.error(result.error.message);
  if (result.status !== 0) process.exit(result.status ?? 1);
}

const [mode, ...rest] = process.argv.slice(2);
if (mode === 'syntax') {
  for (const dir of ['scripts', 'tools/taste/scripts', 'tools/taste/assets']) {
    for (const file of collect(join(root, dir), name => /\.(m?js)$/.test(name))) run(process.execPath, ['--check', file]);
  }
} else if (mode === 'test') {
  const files = collect(join(root, 'scripts'), name => name.endsWith('.test.mjs'));
  if (!files.length) throw new Error('No test files found');
  run(process.execPath, ['--test', ...files]);
} else if (mode === 'python') {
  const options = process.platform === 'win32' ? [['python'], ['py', '-3'], ['python3']] : [['python3'], ['python']];
  const python = options.find(([exe, ...args]) =>
    spawnSync(exe, [...args, '-c', 'import sys; sys.exit(sys.version_info.major != 3)']).status === 0);
  if (!python) throw new Error('Python 3 is required for the local design catalog');
  run(python[0], [...python.slice(1), ...rest]);
} else throw new Error('Expected syntax, test, or python');
