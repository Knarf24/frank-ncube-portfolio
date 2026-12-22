import Image from "next/image";

// The photo is a cut-out framed as a carriage window. On large screens the
// frame stretches to the height of the text beside it (see hero.tsx).
export function HeroPortrait() {
  return (
    <div className="relative lg:h-full" data-testid="hero-portrait">
      <div className="relative aspect-[11/10] overflow-hidden rounded-t-[7rem] rounded-b-2xl border-[7px] border-[#5a1a1f] bg-[linear-gradient(180deg,#f7c873_0%,#e98f45_100%)] shadow-[0_18px_40px_rgba(43,16,20,0.45)] ring-2 ring-inset ring-[#d9a441] lg:aspect-auto lg:h-full lg:min-h-[21rem] lg:rounded-t-[11rem]">
        <Image
          src="/images/frank-ncube-portrait-cutout.webp"
          alt="Portrait of Frank Ncube"
          fill
          priority
          sizes="(min-width: 1024px) 420px, (min-width: 640px) 340px, 260px"
          className="object-cover object-top"
        />
      </div>
    </div>
  );
}
