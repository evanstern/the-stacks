import type { ButtonHTMLAttributes } from "react";

export type EntityKind =
  | "spell"
  | "condition"
  | "action"
  | "rule"
  | "item"
  | "monster";

export const ENTITY_GLYPH: Record<EntityKind, string> = {
  spell: "✦",
  condition: "◐",
  action: "➤",
  rule: "§",
  item: "⚒",
  monster: "☠",
};

const ENTITY_COLOR: Record<EntityKind, string> = {
  spell: "text-[var(--entity-spell)]",
  condition: "text-[var(--entity-condition)]",
  action: "text-[var(--entity-action)]",
  rule: "text-[var(--entity-rule)]",
  item: "text-[var(--entity-item)]",
  monster: "text-[var(--entity-monster)]",
};

/**
 * An entity name as a button: glyph (decorative), coloured name with a dotted underline, and
 * a visually hidden kind word so colour and glyph are never the only cue (FR-026).
 */
export function EntityLink({
  kind,
  name,
  className,
  ...button
}: {
  kind: EntityKind;
  name: string;
} & Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  "children" | "type" | "name"
>) {
  return (
    <button
      type="button"
      className={`underline decoration-dotted underline-offset-2 ${ENTITY_COLOR[kind]}${className ? ` ${className}` : ""}`}
      {...button}
    >
      <span aria-hidden="true">{ENTITY_GLYPH[kind]}</span> {name}
      <span className="sr-only"> {kind}</span>
    </button>
  );
}
