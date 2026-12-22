import { getHubProjects, HUB_URL } from "@/lib/hub-projects";

// The stop where the train runs through the treehouse. Stepping inside opens
// the Project Hub, which is the inside of the same treehouse and has a way
// back to this stop, so the link stays in the same tab.
export async function TreehouseStop() {
  const liveApps = (await getHubProjects()).length;

  return (
    <section id="treehouse" data-scene-from="forest" aria-labelledby="treehouse-heading" className="min-h-[200svh] px-5 md:px-8">
      <div className="sticky top-0 mx-auto w-full max-w-[var(--max-width)] pt-20 md:pt-[20svh]">
        <div data-in-scene className="journey-card w-full max-w-[22rem] p-5 sm:p-7">
          <h2 id="treehouse-heading" className="journey-display text-2xl leading-tight sm:text-3xl">
            Treehouse stop
          </h2>
          <p className="mt-2 text-base leading-7 text-[var(--muted)]">
            My projects sit on the shelves inside
            {liveApps > 0 ? `, with ${liveApps} live apps to try` : ""}.
          </p>
          <a href={HUB_URL} className="journey-button mt-5 scroll-mb-[65svh]">
            Step inside<span className="sr-only"> the Project Hub</span>
          </a>
        </div>
      </div>
    </section>
  );
}
