import { request, type FullConfig } from "@playwright/test";

// `next start` (16.3.1) can leave an image URL hanging for good when the very
// first image it resizes is cancelled, as happens when a test closes its page
// early. Letting one resize finish before the tests start avoids that. Vercel
// resizes images itself, so the live site does not go through this code.
export default async function warmImageOptimizer(config: FullConfig) {
  const api = await request.newContext({ baseURL: config.projects[0].use.baseURL });
  const image = encodeURIComponent("/images/projects/horizon-desk/horizon-desk-team.webp");
  const response = await api.get(`/_next/image?url=${image}&w=256&q=75`);
  if (!response.ok()) throw new Error(`Image optimizer answered ${response.status()}`);
  await api.dispose();
}
