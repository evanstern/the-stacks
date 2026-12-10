import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { classifyCommand, isDesktopSession, desktopAllows } from './no-shell-push-lib.mjs';

const HOOK = fileURLToPath(new URL('./no-shell-push-hook.mjs', import.meta.url));
// Tests must not inherit this process's own CLAUDE_CODE_ENTRYPOINT (it may
// already be 'claude-desktop' when this suite runs inside a desktop session):
// every spawn below passes an explicit env.
const BASE_ENV = { ...process.env };
delete BASE_ENV.CLAUDE_CODE_ENTRYPOINT;
const NON_DESKTOP_ENV = { ...BASE_ENV };
const DESKTOP_ENV = { ...BASE_ENV, CLAUDE_CODE_ENTRYPOINT: 'claude-desktop' };

const run = (command, env = NON_DESKTOP_ENV) =>
  spawnSync('node', [HOOK], { input: JSON.stringify({ tool_input: { command } }), encoding: 'utf8', env });

const BLOCKED = [
  'git push', 'git push -u origin HEAD', 'git push --force-with-lease', 'git -C /x push origin main',
  'git -c a=b push', 'cd x && git push', 'FOO=1 git push', 'env GIT_X=1 git push', 'sudo git push',
  'bash -c "git push origin main"', 'echo hi | xargs git push',
  'gh pr create --title x', 'gh pr merge 5 --merge', 'gh pr edit 5', 'gh pr comment 5 -b hi',
  'gh -R a/b pr create', 'gh issue comment 3', 'gh release create v1', 'gh workflow run ci.yml',
  'gh api -X POST repos/a/b/issues', 'gh api --method=PUT x', 'gh api repos/a/b/issues -f title=x',
  'gh api -XDELETE x',
];
const ALLOWED = [
  'git status', 'git log --oneline', 'git commit -m "fix git push docs"', 'git fetch origin',
  'echo "git push"', 'git diff && echo done', 'gh pr view 5', 'gh pr list', 'gh pr diff 5',
  'gh api repos/a/b/pulls', 'gh api -X GET repos/a/b', 'gh issue view 3', 'gh run view 1',
  'git commit -m "$(cat <<\'EOF\'\ngit push\nEOF\n)"',
];

for (const c of BLOCKED) test(`blocks: ${c}`, () => assert.ok(classifyCommand(c), c));
for (const c of ALLOWED) test(`allows: ${c}`, () => assert.equal(classifyCommand(c), null, c));

test('hook exits 2 with connector guidance on git push', () => {
  const r = run('git push --force');
  assert.equal(r.status, 2);
  assert.match(r.stderr, /connector tools/);
});
test('hook exits 0 on benign command and on bad stdin', () => {
  assert.equal(run('git status').status, 0);
  assert.equal(spawnSync('node', [HOOK], { input: 'nope', env: NON_DESKTOP_ENV }).status, 0);
});

// --- D35 (decision-0047): Claude Desktop carve-out ------------------------

const DESKTOP_ALLOWED = [
  'git push -u origin task-1', 'git -C /x push origin main', 'git push', 'git push origin main',
  'git push -n origin main', 'git push --follow-tags origin x', 'git push --set-upstream origin x',
  'gh pr create --title x', 'gh pr edit 5', 'gh pr comment 5 -b hi',
  'gh pr merge 5 --merge', 'gh pr merge 5 --merge --delete-branch', 'gh pr merge 5 --merge -d',
];
const DESKTOP_BLOCKED = [
  'git push --force', 'git push -f', 'git push --force-with-lease', 'git push origin +main',
  'git push origin :old', 'git push --delete origin x', 'git push --no-verify', 'git push --mirror',
  'git push -fu origin x', 'git push -df origin x',
  // Abbreviated long options: git's parse-options accepts any unambiguous
  // prefix of a long option, so these are equivalent to the full spelling.
  'git push --forc origin x', 'git push --no-veri origin x', 'git push --del origin x', 'git push --mir',
  'gh pr merge 5 --squash', 'gh pr merge 5', 'gh pr merge 5 --rebase', 'gh pr merge 5 --merge --admin',
  'gh api -X POST x', 'gh release create v1', 'gh issue comment 3',
  'bash -c "git push"', 'echo x | xargs git push', 'git push && gh pr merge 5 --squash',
];

for (const c of DESKTOP_ALLOWED) test(`desktopAllows true: ${c}`, () => assert.equal(desktopAllows(c), true, c));
for (const c of DESKTOP_BLOCKED) test(`desktopAllows false: ${c}`, () => assert.equal(desktopAllows(c), false, c));

test('isDesktopSession', () => {
  assert.equal(isDesktopSession({ CLAUDE_CODE_ENTRYPOINT: 'claude-desktop' }), true);
  assert.equal(isDesktopSession({ CLAUDE_CODE_ENTRYPOINT: 'claude-code' }), false);
  assert.equal(isDesktopSession({}), false);
});

test('hook: desktop session allows own-branch push, blocks force-push', () => {
  const allowed = run('git push -u origin x', DESKTOP_ENV);
  assert.equal(allowed.status, 0, allowed.stderr);
  const forced = run('git push --force', DESKTOP_ENV);
  assert.equal(forced.status, 2);
  assert.match(forced.stderr, /connector tools/);
});

test('hook: non-desktop session still blocks own-branch push', () => {
  const r = run('git push -u origin x', NON_DESKTOP_ENV);
  assert.equal(r.status, 2);
});
