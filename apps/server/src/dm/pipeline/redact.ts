/**
 * Secret redaction for the reply excerpt kept on a failed model call
 * (spec 140). Replaces credential-shaped strings with `[redacted]`; a reply
 * that carries none passes through unchanged.
 */

const PATTERNS: RegExp[] = [
  /\bBearer\s+[A-Za-z0-9._~+/=-]{8,}/gi,
  /\bsk-[A-Za-z0-9_-]{8,}/g,
  /\b(?:ghp|gho|ghs|github_pat)_[A-Za-z0-9_]{12,}/g,
  /\bAKIA[0-9A-Z]{16}\b/g,
  /\beyJ[A-Za-z0-9_-]{8,}\.[A-Za-z0-9_-]{8,}\.[A-Za-z0-9_-]{8,}/g,
  /(["']?(?:api[_-]?key|secret|token|password|authorization)["']?\s*[:=]\s*["']?)[^\s"',}]{6,}/gi,
];

export function redactSecrets(text: string): string {
  let out = text;
  for (const p of PATTERNS) {
    out = out.replace(p, (m, prefix: unknown) =>
      typeof prefix === "string" ? `${prefix}[redacted]` : "[redacted]",
    );
  }
  return out;
}
