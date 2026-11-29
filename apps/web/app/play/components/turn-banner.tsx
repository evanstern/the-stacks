import type { TurnBannerView } from "../view-model.ts";

function Pip({ label, free }: { label: string; free: boolean }) {
  return (
    <span className="inline-flex items-center gap-1">
      <span
        role="img"
        aria-label={`${label} ${free ? "available" : "used"}`}
        data-free={free}
        className={`inline-block size-3 rounded-full border border-primary ${
          free ? "bg-primary" : "bg-transparent"
        }`}
      />
      <span aria-hidden="true">{label}</span>
    </span>
  );
}

/** Round, active combatant and the Action and Bonus pips (spec 133 FR-001). */
export function TurnBanner({ banner }: { banner: TurnBannerView | null }) {
  if (!banner) return null;
  return (
    <section
      aria-label="Turn banner"
      className="flex flex-wrap items-center gap-x-4 gap-y-1 border-t border-border bg-card px-3 py-2 text-sm"
    >
      <span className="font-medium">Round {banner.round}</span>
      <span>{banner.activeLabel}</span>
      <span className="ml-auto inline-flex items-center gap-3">
        <Pip label="Action" free={banner.pips.action} />
        <Pip label="Bonus" free={banner.pips.bonus} />
      </span>
    </section>
  );
}
