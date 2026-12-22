import type { ReactNode } from "react";

// A solid page that slides over the painted scenery. Its foot is a strip kept
// clear for the train: text scrolls out of sight behind the strip instead of
// running under the train.
export function Sheet({ children, night = false }: { children: ReactNode; night?: boolean }) {
  return (
    <div data-sheet className={`journey-sheet ${night ? "journey-night" : ""}`}>
      {children}
      <div aria-hidden="true" className="journey-lane" />
    </div>
  );
}
