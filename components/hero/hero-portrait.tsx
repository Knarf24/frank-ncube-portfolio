import Image from "next/image";

// The photo is a cut-out that fills one side of the name card, so picture and
// name read as one object (see hero.tsx).
export function HeroPortrait() {
  return (
    <div data-testid="hero-portrait" className="relative h-[12.5rem] overflow-hidden bg-[#b9c9c4] sm:h-auto sm:w-[15rem] sm:shrink-0 lg:w-[17rem]">
      <Image
        src="/images/frank-ncube-portrait-cutout.webp"
        alt="Portrait of Frank Ncube"
        fill
        priority
        sizes="(min-width: 1024px) 420px, (min-width: 640px) 340px, 260px"
        className="object-contain object-bottom sm:object-cover sm:object-top"
      />
    </div>
  );
}
