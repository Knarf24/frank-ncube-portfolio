import type { Tone } from "@/data/top-work";

// The project map on /classic: four districts, each opening that part of the
// Project Hub, and a light for every project. Positions are percentages of the
// painting. The hub has the same map, with the full list of projects.
export const districts: { tone: Tone; name: string; hash: string; x: number; y: number }[] = [
  { tone: "ml", name: "AI and data", hash: "#ai-and-data", x: 20, y: 4.5 },
  { tone: "web", name: "Web products", hash: "#web-products", x: 78, y: 7 },
  { tone: "cam", name: "Cameras and sensors", hash: "#cameras-and-sensors", x: 13, y: 87 },
  { tone: "team", name: "Built with a team", hash: "#built-with-a-team", x: 84, y: 90 },
];

export const lights: { title: string; href: string; tone: Tone; x: number; y: number }[] = [
  { title: "TrafficFlow", href: "/apps/trafficflow", tone: "ml", x: 11, y: 24 },
  { title: "ShopAccess AI", href: "/projects/shopaccess-ai", tone: "ml", x: 19, y: 13 },
  { title: "Stock Signal", href: "/apps/stock-signal", tone: "ml", x: 26, y: 24 },
  { title: "Research Compass", href: "/apps/research-compass", tone: "ml", x: 34, y: 15 },
  { title: "Triage360", href: "/projects/triage360", tone: "ml", x: 37, y: 30 },
  { title: "Movie Recommender", href: "/apps/movie-recommender", tone: "ml", x: 26, y: 36 },
  { title: "Brand Monitor", href: "/apps/brand-monitor", tone: "ml", x: 15, y: 38 },
  { title: "Weather Brief", href: "/apps/weather-brief", tone: "ml", x: 43, y: 24 },
  { title: "EtenMall", href: "/projects/etenmall", tone: "web", x: 62, y: 23 },
  { title: "Potluck", href: "/apps/potluck", tone: "web", x: 73, y: 20 },
  { title: "Ship Log", href: "/apps/ship-log", tone: "web", x: 83, y: 27 },
  { title: "Voice Helper", href: "/apps/voice-helper", tone: "web", x: 70, y: 36 },
  { title: "Brain Games Arcade", href: "/apps/brain-games-arcade", tone: "web", x: 91, y: 17 },
  { title: "Security Watch", href: "/apps/security-watch", tone: "cam", x: 5, y: 60 },
  { title: "Smart Crosswalk Monitor", href: "/apps/smart-crosswalk-monitor", tone: "cam", x: 14, y: 55 },
  { title: "Driver Drowsiness Alert", href: "/apps/driver-drowsiness-alert", tone: "cam", x: 22, y: 62 },
  { title: "Safe Entry Checkpoint", href: "/apps/safe-entry-checkpoint", tone: "cam", x: 31, y: 53 },
  { title: "Face Attendance", href: "/apps/face-attendance", tone: "cam", x: 8, y: 74 },
  { title: "Touchless Kiosk", href: "/apps/gesture-kiosk", tone: "cam", x: 19, y: 75 },
  { title: "Business Card Scanner", href: "/apps/business-card-scanner", tone: "cam", x: 30, y: 67 },
  { title: "Horizon Desk", href: "/projects/horizon-desk", tone: "team", x: 84, y: 66 },
  { title: "LifeMap AI", href: "/apps/lifemap-ai", tone: "team", x: 66, y: 84 },
];
