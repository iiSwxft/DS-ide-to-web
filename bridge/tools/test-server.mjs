import { spawnSync } from 'node:child_process';

// Discover server tests from their own directory, without shell or Node glob expansion.
const result = spawnSync(process.execPath, ['--test', '--test-timeout=15000'], {
  cwd: new URL('../server/test/', import.meta.url),
  stdio: 'inherit',
});

if (result.error) throw result.error;
process.exitCode = result.status ?? 1;
