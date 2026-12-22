"use client";

import Image, { type ImageLoaderProps } from "next/image";

// The paintings are already compressed, in a full and a phone size, so they are
// served as they are instead of being resized again for every screen width.
const ready = ({ src, width }: ImageLoaderProps) =>
  width <= 1300 ? src.replace(".webp", "-small.webp") : src;

export function Painting({
  name,
  alt,
  height,
  sizes,
  first = false,
}: {
  name: "hero" | "map" | "route";
  alt: string;
  height: number;
  sizes: string;
  first?: boolean;
}) {
  return (
    <Image
      loader={ready}
      src={`/images/night/${name}.webp`}
      alt={alt}
      width={2400}
      height={height}
      sizes={sizes}
      priority={first}
    />
  );
}
