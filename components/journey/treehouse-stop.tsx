import { DoorOpen } from "lucide-react";
import { getHubProjects, HUB_URL } from "@/lib/hub-projects";

// The stop where the train runs through the treehouse. Stepping inside opens
// the Project Hub, which is the inside of the same treehouse and has a way
// back to this stop, so the link stays in the same tab.
export async function TreehouseStop() {
  const liveApps = (await getHubProjects()).length;

  return (
    <section id="treehouse" aria-labelledby="treehouse-heading" className="relative min-h-[190vh] px-5 md:px-8">
      <div className="sticky top-0 mx-auto flex min-h-[100svh] w-full max-w-[var(--max-width)] items-start pt-28 md:items-center md:pb-40 md:pt-24">
        <div className="journey-card w-full max-w-[27rem] p-6 sm:p-9">
          <h2 id="treehouse-heading" className="journey-display text-4xl leading-none text-[var(--accent)] sm:text-5xl">
            Treehouse stop
          </h2>
          <p className="mt-4 text-base leading-7 text-[var(--text)] sm:text-lg">
            My projects sit on the shelves in here
            {liveApps > 0 ? `, including ${liveApps} live apps you can try` : ""}. The
            train will wait for you.
          </p>
          <a
            href={HUB_URL}
            className="mt-6 inline-flex min-h-12 items-center gap-2 rounded-xl bg-[var(--accent)] px-6 text-base font-bold text-[var(--on-accent)] shadow-[0_3px_0_rgba(0,0,0,0.3)] hover:brightness-110"
          >
            <DoorOpen aria-hidden="true" size={19} /> Step inside
            <span className="sr-only"> the Project Hub</span>
          </a>
        </div>
      </div>
    </section>
  );
}
