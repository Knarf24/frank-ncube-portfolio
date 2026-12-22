// The six projects on /classic, in the order they are shown. Each is a short
// version of its own case study: why it exists, what it does, one result, and
// what a reader should know before trusting it.
export type Tone = "ml" | "web" | "cam" | "team";

export type TopWork = {
  id: string;
  title: string;
  tone: Tone;
  summary: string;
  why: string;
  does: string[];
  results: { value: string; label: string }[];
  note: string;
  stack: string;
  caseStudy: string;
  demo?: { href: string; label: string };
  code?: { href: string; label: string };
};

const repo = (name: string) => ({ href: `https://github.com/Knarf24/${name}`, label: "Code" });

export const topWork: TopWork[] = [
  {
    id: "trafficflow",
    title: "TrafficFlow",
    tone: "ml",
    summary: "Forecasts queues at drive-throughs and parking exits, then plans the staff.",
    why: "A line of cars outside a Chick-fil-A one night made me ask how queues form. Managers mostly guess how many people each shift needs.",
    does: [
      "Simulates every car, with limited waiting space",
      "Trained a random forest to forecast arrivals every 15 minutes",
      "Counts cars from a video, in the browser",
    ],
    results: [
      { value: "24%", label: "less error than “same time last week”, 15 minutes ahead" },
      { value: "7.6%", label: "less error than a 4-week average, a day ahead" },
    ],
    note: "The data is synthetic. Planning staff from my forecast was not yet cheaper than using last week’s counts, and I say so.",
    stack: "Python, scikit-learn, OpenCV",
    caseStudy: "/apps/trafficflow",
    demo: { href: "https://knarf24.github.io/trafficflow/", label: "Open the app" },
    code: repo("trafficflow"),
  },
  {
    id: "etenmall",
    title: "EtenMall",
    tone: "web",
    summary: "Online storefronts for businesses in Zimbabwe, run from one dashboard.",
    why: "Businesses that want to sell online need their own store, and one place for products, stock across branches and orders.",
    does: [
      "Each business gets a separate, isolated store",
      "Products, variants, branch stock, staff roles and orders",
      "Guest checkout, with payments in test mode only",
    ],
    results: [
      { value: "4,412", label: "unit tests pass locally" },
      { value: "83", label: "database migrations with tested access rules" },
    ],
    note: "In development. Online payments are not live yet, and the code is private.",
    stack: "Next.js, TypeScript, Supabase",
    caseStudy: "/projects/etenmall",
    demo: { href: "https://app.etenmall.com/demo", label: "Open the app" },
  },
  {
    id: "potluck",
    title: "Potluck",
    tone: "web",
    summary: "One room where people build a project together, each with their own AI.",
    why: "Two people building with AI end up in separate chats, pasting code back and forth. Neither AI sees what the other changed.",
    does: [
      "Join with a link and a name, no account",
      "Live calls, shared tasks and a live preview",
      "Each AI connects with a private key, never a password",
    ],
    results: [
      { value: "6", label: "people in one room" },
      { value: "20", label: "automated tests pass" },
    ],
    note: "Task claims and version checks stop people and AIs from overwriting each other.",
    stack: "Node.js, MCP, WebRTC, Redis",
    caseStudy: "/apps/potluck",
    demo: { href: "https://potluck-rooms.vercel.app", label: "Open the app" },
    code: repo("potluck"),
  },
  {
    id: "shopaccess-ai",
    title: "ShopAccess AI",
    tone: "ml",
    summary: "A shopping assistant that can’t spend money you didn’t approve.",
    why: "AI shopping assistants can sound more certain than the evidence allows. What should software be allowed to buy for you?",
    does: [
      "Works in English and Spanish",
      "The server checks every recommendation",
      "Checkout is refused until the shopper sets a limit",
    ],
    results: [
      { value: "2,568", label: "automated tests pass locally" },
      { value: "Solo", label: "entry, PayPal AI Hackathon" },
    ],
    note: "The catalog and payments are simulated. The hosted demo needs a passphrase. Built with AI-assisted development that I directed.",
    stack: "Next.js, TypeScript, LLM APIs",
    caseStudy: "/projects/shopaccess-ai",
    demo: { href: "https://shopaccess-ai.onrender.com", label: "Demo (passphrase needed)" },
    code: repo("shopaccess-ai"),
  },
  {
    id: "security-watch",
    title: "Security Watch",
    tone: "cam",
    summary: "Turns a webcam into a guard for a small shop after closing time.",
    why: "I offered it to some of my WiFi customers to guard cars and driveways. It raised alarms for every passer-by, and that taught me the most.",
    does: [
      "Looks only when something moves",
      "Spots people when closed, and knives or bats at any time",
      "Sends a photo and clip to your phone",
    ],
    results: [
      { value: "3", label: "alarm rules: always, after hours only, or off" },
    ],
    note: "It can see a person but not whether that person matters. That question is why I want to study machine learning.",
    stack: "Python, OpenCV, NanoDet",
    caseStudy: "/apps/security-watch",
    demo: { href: "https://knarf24.github.io/security-watch/", label: "Open the app" },
    code: repo("security-watch"),
  },
  {
    id: "horizon-desk",
    title: "Horizon Desk",
    tone: "team",
    summary: "Helps bank staff find customers with idle cash, with a person making credit decisions.",
    why: "Branch bankers have few ways to see who has money sitting in a low-interest account.",
    does: [
      "Fixed rules decide who is eligible, not the AI",
      "AI drafts the message",
      "Credit goes to a human banker",
    ],
    results: [
      { value: "3", label: "people, SteelHacks XIII, Pittsburgh" },
    ],
    note: "I worked mostly on the frontend and some of the backend. All customer data is synthetic.",
    stack: "Next.js, TypeScript, ElevenLabs",
    caseStudy: "/projects/horizon-desk",
    code: { href: "https://devpost.com/software/nexa-j9g8ys", label: "Devpost" },
  },
];
