import assert from 'node:assert/strict';
import {spawnSync} from 'node:child_process';
const run = branch => spawnSync(process.execPath, ['--input-type=module', '-e', "await import('./scripts/branch-guard.mjs'); console.log('continue')"], {env: {...process.env, WORKERS_CI_BRANCH: branch ?? ''}, encoding: 'utf8'});
const other = run('feature/test');
assert.equal(other.status, 1);
assert.match(other.stderr, /Only main is built and deployed/);
assert.doesNotMatch(other.stdout, /continue/);
for (const ok of ['main', undefined]) { const r = run(ok); assert.equal(r.status, 0); assert.match(r.stdout, /continue/); }
// The Cloudflare build entry point must load the guard before the site build.
import fs from 'node:fs';
assert(fs.readFileSync('scripts/build-cloudflare.mjs', 'utf8').startsWith("import './branch-guard.mjs';"));
console.log('PASS only main builds for Cloudflare; other branches stop before upload');
