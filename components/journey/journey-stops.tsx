// Stretches with nothing to read but a place name, so the scenery has the
// screen to itself between two sheets.

function Place({ name, note }: { name: string; note: string }) {
  return (
    <div className="mx-auto w-full max-w-[var(--max-width)]">
      <p data-in-scene className="journey-place">
        <strong>{name}</strong>
        <span>{note}</span>
      </p>
    </div>
  );
}

export function DepartureStop() {
  return (
    <section id="departure" aria-label="Departure" className="min-h-[95svh] px-5 md:px-8">
      <Place name="Victoria Falls, Zimbabwe" note="The train leaves from here" />
    </section>
  );
}

export function FlightStop() {
  return (
    <section id="flight" data-scene-from="ocean" aria-label="Flight" className="min-h-[230svh] px-5 md:px-8">
      <div className="sticky top-24">
        <Place name="Zimbabwe to the USA" note="Next stop, North Carolina" />
      </div>
    </section>
  );
}

export function CarolinaStop() {
  return (
    <section id="carolina" data-scene-from="carolina" aria-label="North Carolina" className="min-h-[135svh] px-5 pt-[30svh] md:px-8">
      <Place name="Salisbury, North Carolina" note="Where I study now" />
    </section>
  );
}

// The end of the line. Nothing to read, only the train at the platform.
export function StationStop() {
  return <div data-scene-from="station" aria-hidden="true" className="min-h-[100svh]" />;
}
