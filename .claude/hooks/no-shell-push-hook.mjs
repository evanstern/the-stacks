// no-shell-push-hook.mjs — Claude Code PreToolUse(Bash) guard (INF-39, rule 13).
// Exit 2 + stderr message when the command is a shell GitHub write. D35
// (decision-0047): a Claude Desktop session is let through for the narrow
// carve-out in `desktopAllows` (own-branch/fast-forward push, `gh pr
// create|edit|comment`, `gh pr merge --merge`).
import { readFileSync } from 'node:fs';
import { classifyCommand, GUIDANCE, isDesktopSession, desktopAllows } from './no-shell-push-lib.mjs';

function main() {
  let command;
  try {
    command = JSON.parse(readFileSync(0, 'utf8'))?.tool_input?.command;
  } catch {
    return; // malformed stdin: fail open (matches root-guard)
  }
  if (typeof command !== 'string') return;
  const hit = classifyCommand(command);
  if (hit && !(isDesktopSession() && desktopAllows(command))) {
    process.stderr.write(`no-shell-push: blocked \`${hit}\`.\n${GUIDANCE}\n`);
    process.exit(2);
  }
}
main();
