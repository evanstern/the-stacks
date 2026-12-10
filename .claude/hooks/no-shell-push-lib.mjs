// no-shell-push-lib.mjs — pure classifier for rule 13 (INF-37 / INF-39):
// all GitHub writes go through the Paperclip GitHub connector tools, never
// shell `git push` or `gh` write commands. Reuses the quote-aware scanner so a
// `git push` inside a quoted commit message or heredoc is not a violation.
// D35 (decision-0047): a Claude Desktop session has no Paperclip connector, so
// `isDesktopSession`/`desktopAllows` below carve out a narrow set of shell
// forms (own-branch push, fast-forward push, `gh pr create|edit|comment`,
// `gh pr merge --merge`) for that case only — see desktopAllows.
import { scanCommand } from './shell-scan.mjs';

export const GUIDANCE =
  'Rule 13 (INF-37): push and open PRs only through the Paperclip GitHub connector tools ' +
  '(push-files, create-or-update-file, delete-file, create-branch, create-pull-request, ' +
  'update-pull-request, merge-pull-request, ...). Never shell `git push` (any form) or `gh` ' +
  'write commands (`gh pr create|merge|edit|comment`, non-GET `gh api`). If the connector lacks ' +
  'access, request it via connections_search/connection_request and block on the card. ' +
  'D35: a Claude Desktop session (no Paperclip connector) may instead run the narrow carve-out ' +
  'in `desktopAllows` — own-branch/fast-forward push, `gh pr create|edit|comment`, `gh pr merge --merge`.';

const WRAPPERS = new Set(['env', 'command', 'sudo', 'exec', 'nohup', 'time', 'nice', 'builtin']);
const SHELLS = new Set(['sh', 'bash', 'zsh', 'dash']);
const GIT_OPTS_WITH_VALUE = new Set(['-C', '-c', '--git-dir', '--work-tree', '--namespace', '--exec-path']);
const GH_OPTS_WITH_VALUE = new Set(['-R', '--repo', '--hostname']);
// Verbs that mutate GitHub state under any `gh <noun>`.
const GH_WRITE_VERBS = new Set([
  'create', 'merge', 'edit', 'comment', 'close', 'reopen', 'review', 'ready', 'lock', 'unlock',
  'delete', 'upload', 'run', 'rerun', 'cancel', 'fork', 'transfer', 'archive', 'unarchive',
  'rename', 'sync', 'set', 'remove', 'add', 'develop', 'pin', 'unpin', 'enable', 'disable',
  'update-branch', 'import', 'delete-asset',
]);
const GH_API_FIELD_FLAGS = /^(-f|-F|--field|--raw-field|--input)(=|$)/;

function stripPrefix(tokens) {
  let i = 0;
  while (i < tokens.length) {
    const t = tokens[i];
    if (/^[A-Za-z_][A-Za-z0-9_]*=/.test(t) || WRAPPERS.has(t) || (WRAPPERS.has(tokens[i - 1]) && t.startsWith('-'))) i++;
    else break;
  }
  return tokens.slice(i);
}

function gitSubcommand(args) {
  for (let i = 0; i < args.length; i++) {
    const a = args[i];
    if (GIT_OPTS_WITH_VALUE.has(a)) { i++; continue; }
    if (a.startsWith('-')) continue;
    return a;
  }
  return null;
}

function ghPositionals(args) {
  const out = [];
  for (let i = 0; i < args.length; i++) {
    const a = args[i];
    if (GH_OPTS_WITH_VALUE.has(a)) { i++; continue; }
    if (a.startsWith('-')) continue;
    out.push(a);
  }
  return out;
}

function ghApiIsWrite(args) {
  let method = null;
  let hasField = false;
  for (let i = 0; i < args.length; i++) {
    const a = args[i];
    if (a === '-X' || a === '--method') method = args[++i] ?? '';
    else if (a.startsWith('--method=')) method = a.slice(9);
    else if (/^-X./.test(a)) method = a.slice(2);
    else if (GH_API_FIELD_FLAGS.test(a)) hasField = true;
  }
  if (method !== null) return method.toUpperCase() !== 'GET' || false;
  return hasField; // fields default the method to POST
}

function classifyTokens(rawTokens, depth) {
  const tokens = stripPrefix(rawTokens);
  if (tokens.length === 0) return null;
  const head = tokens[0].split('/').pop();
  if (head === 'git') {
    return gitSubcommand(tokens.slice(1)) === 'push' ? 'git push' : null;
  }
  if (head === 'gh') {
    const args = tokens.slice(1);
    const pos = ghPositionals(args);
    if (pos[0] === 'api') return ghApiIsWrite(args.slice(args.indexOf('api') + 1)) ? 'gh api (non-GET)' : null;
    if (pos.length >= 2 && GH_WRITE_VERBS.has(pos[1])) return `gh ${pos[0]} ${pos[1]}`;
    return null;
  }
  if (SHELLS.has(head) && depth < 3) {
    const ci = tokens.findIndex((t) => /^-[a-z]*c[a-z]*$/.test(t));
    if (ci !== -1 && tokens[ci + 1] !== undefined) return classifyCommand(tokens[ci + 1], depth + 1);
  }
  if (head === 'xargs' && depth < 3) return classifyTokens(tokens.slice(1), depth + 1);
  return null;
}

/** @returns {string|null} the offending command family, or null if allowed. */
export function classifyCommand(command, depth = 0) {
  const scan = scanCommand(command);
  if (!scan.ok) {
    // Fail closed only when the text clearly names a write; otherwise allow.
    return /\bgit\b[^\n]*\bpush\b|\bgh\s+(pr|api|issue|release|repo|workflow)\b/.test(command) ? 'unparseable git/gh command' : null;
  }
  for (const segment of scan.segments) {
    const hit = classifyTokens(segment.map((t) => t.value), depth);
    if (hit) return hit;
  }
  return null;
}

// --- D35 (decision-0047): Claude Desktop carve-out ------------------------
// A desktop session has no Paperclip connector, so it may shell: push its own
// branch (no force), fast-forward push to main, and `gh pr create|edit|comment`
// / `gh pr merge --merge`. Never force-push, squash, rebase, or delete.

/** @returns {boolean} true when running as a Claude Desktop session. */
export function isDesktopSession(env = process.env) {
  return env.CLAUDE_CODE_ENTRYPOINT === 'claude-desktop';
}

// Short-flag clusters (e.g. `-fu`, `-df`) that bundle a force/delete letter
// with another boolean short flag — git push still honors the bundled form.
const GIT_PUSH_FORCE_OR_DELETE_CLUSTER = /^-[A-Za-z]{2,}$/;

// Long options git push's parse-options rejects without force/delete/prune.
// git's option parser accepts any UNAMBIGUOUS PREFIX of a long option (see
// gitcli(7)), so `--forc`, `--no-veri`, `--del`, `--mir` all work exactly
// like the full spelling — a denylist of exact strings misses those and lets
// an abbreviated `--force`/`--no-verify` slip past both this hook and the
// pre-push backstop. isDeniedLongOptPrefix below denies any `--name` (>= 4
// chars, i.e. at least `--xx`) that is itself a prefix of one of these,
// matching on the option name only (an `=value` suffix is stripped first).
// An ambiguous prefix (one that is a prefix of more than one entry) is
// denied too — failing closed on ambiguity is intentional, not a bug.
const GIT_PUSH_DENIED_LONG_OPTS = [
  '--force', '--force-with-lease', '--force-if-includes',
  '--mirror', '--all', '--delete', '--prune', '--no-verify',
];

function isDeniedLongOptPrefix(name) {
  if (name.length < 4) return false; // shorter than the minimal `--xx`
  return GIT_PUSH_DENIED_LONG_OPTS.some((opt) => opt.startsWith(name));
}

function gitPushArgs(gitArgs) {
  for (let i = 0; i < gitArgs.length; i++) {
    const a = gitArgs[i];
    if (GIT_OPTS_WITH_VALUE.has(a)) { i++; continue; }
    if (a.startsWith('-')) continue;
    return gitArgs.slice(i + 1); // a is the 'push' subcommand itself
  }
  return [];
}

function gitPushDesktopAllowed(gitArgs) {
  const pushArgs = gitPushArgs(gitArgs);
  for (const a of pushArgs) {
    if (a === '-f' || a === '-d') return false;
    if (GIT_PUSH_FORCE_OR_DELETE_CLUSTER.test(a) && /[fd]/.test(a.slice(1))) return false;
    if (a.startsWith('--')) {
      if (isDeniedLongOptPrefix(a.split('=')[0])) return false;
    } else if (!a.startsWith('-')) {
      // Positional refspec: `+ref` forces, `:ref` deletes the remote ref.
      if (a.startsWith('+') || a.startsWith(':')) return false;
    }
  }
  return true;
}

function ghPrMergeDesktopAllowed(args) {
  if (!args.includes('--merge')) return false;
  const DENY = new Set(['--squash', '-s', '--rebase', '-r', '--admin']);
  for (const a of args) if (DENY.has(a)) return false;
  return true; // --delete-branch / -d allowed: it only removes the session's own PR head branch
}

function ghDesktopAllowed(args) {
  const pos = ghPositionals(args);
  if (pos[0] !== 'pr') return false; // gh api, release, issue, repo, workflow, ... never allowed
  if (pos[1] === 'create' || pos[1] === 'edit' || pos[1] === 'comment') return true;
  if (pos[1] === 'merge') return ghPrMergeDesktopAllowed(args);
  return false;
}

function segmentDesktopAllowed(rawTokens) {
  const tokens = stripPrefix(rawTokens);
  if (tokens.length === 0) return true;
  const head = tokens[0].split('/').pop();
  if (SHELLS.has(head) || head === 'xargs') return false; // no nested forms in the carve-out
  if (head === 'git') return gitPushDesktopAllowed(tokens.slice(1));
  if (head === 'gh') return ghDesktopAllowed(tokens.slice(1));
  return false;
}

/**
 * @returns {boolean} true only when every flagged segment of `command` falls
 * inside the D35 desktop carve-out. Callers must also check `isDesktopSession`.
 */
export function desktopAllows(command) {
  const scan = scanCommand(command);
  if (!scan.ok) return false; // can't verify safety of an unparseable command
  for (const segment of scan.segments) {
    const rawTokens = segment.map((t) => t.value);
    const hit = classifyTokens(rawTokens, 0);
    if (!hit) continue; // not flagged by the base classifier; nothing to carve out
    if (!segmentDesktopAllowed(rawTokens)) return false;
  }
  return true;
}
