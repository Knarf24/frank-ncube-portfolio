// The two stops with nothing to read but a sign, so the scenery has the screen
// to itself: the train leaving Victoria Falls, and the flight to the USA.

export function DepartureStop() {
  return (
    <section id="departure" aria-label="Departure" className="relative min-h-[150vh] px-5 md:px-8">
      <div className="sticky top-0 mx-auto flex min-h-[100svh] w-full max-w-[var(--max-width)] items-start pt-24">
        <p className="journey-stop-sign">
          <strong>Victoria Falls, Zimbabwe</strong>
          The train leaves from here
        </p>
      </div>
    </section>
  );
}

export function FlightStop() {
  return (
    <section id="flight" aria-label="Flight" className="relative min-h-[210vh] px-5 md:px-8">
      <div className="sticky top-0 mx-auto flex min-h-[100svh] w-full max-w-[var(--max-width)] items-start pt-24">
        <p className="journey-stop-sign">
          <strong>Zimbabwe to the USA</strong>
          Next stop, North Carolina
        </p>
      </div>
    </section>
  );
}
