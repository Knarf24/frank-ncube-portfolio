import { request, type FullConfig } from "@playwright/test";

// `next start` (16.3.1) leaves an image URL hanging for good when a request for
// it is cancelled while the original file is still being read, as happens when a
// test closes its page early. An image that is already resized is safe, so every
// image the pages use is resized once before the tests start. Vercel resizes
// images itself, so the live site does not go through this code.
export default async function warmImageOptimizer(config: FullConfig) {
  const api = await request.newContext({
    baseURL: config.projects[0].use.baseURL,
    // Resized images are stored per format, so ask for the one browsers get.
    extraHTTPHeaders: { accept: "image/webp,*/*" },
  });

  const paths = new Set(["/"]);
  const images = new Set<string>();
  // The set grows while it is read, so this follows links to every page.
  for (const path of paths) {
    const html = (await (await api.get(path)).text()).replaceAll("&amp;", "&");
    for (const [, href] of html.matchAll(/href="(\/(?!_next)[^"#?.]*)["#?]/g)) paths.add(href);
    for (const [image] of html.matchAll(/\/_next\/image\?url=[^" ,\\]+/g)) images.add(image);
  }

  const queue = [...images];
  await Promise.all(
    Array.from({ length: 4 }, async () => {
      for (let image = queue.pop(); image; image = queue.pop()) {
        const response = await api.get(image);
        if (!response.ok()) throw new Error(`${image} answered ${response.status()}`);
      }
    }),
  );
  await api.dispose();
}
