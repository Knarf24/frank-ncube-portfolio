// Write-ups for the live apps on the Project Hub. Every statement comes from
// the app's own public README (github.com/Knarf24/<repo>). An app on the hub
// without an entry here still gets a page, built from its GitHub description.

export type HubWriteup = {
  // Display name when it differs from the title made from the repo name.
  title?: string;
  // Public address to link to instead of the repo's About website.
  demoUrl?: string;
  category: string;
  // Month the app went live, shown as a chip on its card.
  date: string;
  builtWith: string;
  problem: string;
  overview: string;
  features: string[];
  howItWorks?: string[];
  note?: string;
};

export const hubWriteups: Record<string, HubWriteup> = {
  "brain-games-arcade": {
    category: "Python · Games",
    date: "Nov 2026",
    builtWith: "Python (standard library) running in the browser with Pyodide",
    problem:
      "Most free puzzle apps are full of ads, ask you to sign up and need a connection. Families and schools want short, healthy screen time that actually trains thinking.",
    overview:
      "Four classic brain games in one page, free, with no ads and no sign-up. It works on a phone and keeps working offline after the first visit.",
    features: [
      "2048 with one-step undo, Mastermind, Hangman (75 words in 5 topics) and Cows and Bulls",
      "Daily puzzles: everyone gets the same four puzzles each day, with a shareable result",
      "A coach in Mastermind and Cows and Bulls that counts the codes still possible and suggests the most useful guess (Knuth's minimax idea)",
      "Daily streak, wins and best scores, saved only on your device",
    ],
  },
  "brand-monitor": {
    category: "Python · NLP",
    date: "Nov 2026",
    builtWith: "Python and VADER sentiment, in the browser with Pyodide and in a scheduled GitHub Actions job",
    problem:
      "Small businesses rarely know what people say about them online, and checking every news site and forum by hand takes hours.",
    overview:
      "Type a brand, product or name and the app gathers what news sites, Reddit, Hacker News and Mastodon said about it, then scores every mention by mood.",
    features: [
      "Mood score from 0 to 100, with the share of positive, neutral and negative mentions",
      "Mood per source and per day, plus what people praise and complain about",
      "Early warning when complaints rise or mentions suddenly spike",
      "Tracked brands are checked twice a day so the mood can be followed over weeks",
      "Paste your own reviews to score text from sites the app can't read, and download every mention as CSV",
    ],
    note: "X (Twitter) is not included because its API is paid. Mood scoring is English only.",
  },
  "business-card-scanner": {
    category: "Python · OCR",
    date: "Nov 2026",
    builtWith: "Python (NumPy) in the browser with Pyodide, and Tesseract.js for reading text",
    problem:
      "After a meeting or an expo you come home with a pile of business cards, and typing each one into your phone takes ages.",
    overview:
      "Snap a card or upload a picture. The app reads it and fills in the name, title, company, phone numbers, email, website and address for you to check.",
    features: [
      "Add to phone: download a vCard that opens straight in Contacts on iPhone and Android",
      "Save to a searchable list and export everything as vCard or a CSV spreadsheet",
      "Works with dark cards, coloured cards and photos of a card lying on a table",
      "Nothing is uploaded: pictures and contacts stay on your device",
    ],
    howItWorks: [
      "Clean up the photo: best-contrast channel, dark cards flipped, shadows evened out, card cut from the background",
      "Read the text with Tesseract",
      "Find the details by pattern and keyword: emails, phones (mobile, office, fax), address, title, company and name",
    ],
  },
  "driver-drowsiness-alert": {
    category: "JavaScript · Computer vision",
    date: "Nov 2026",
    builtWith: "JavaScript and MediaPipe Face Landmarker, entirely in the browser",
    problem:
      "Tired drivers cause crashes, and the warning signs (long blinks, a nodding head, yawning) show up before it is too late.",
    overview:
      "A webcam co-pilot that watches for those signs and wakes the driver with a siren and a spoken warning. No install, no server, and no video leaves the device.",
    features: [
      "Face tracking with 478 landmarks from the webcam",
      "Eye closure and blink detection, calibrated to your own eyes in the first 3 seconds",
      "Head drop, tilt and yawn detection, and a warning when you look away from the road",
      "Siren, spoken warning and a flashing screen, plus an alertness score and PERCLOS",
    ],
    note: "A demo and a safety aid, not a substitute for rest.",
  },
  "face-attendance": {
    category: "Python · Computer vision",
    date: "Nov 2026",
    builtWith: "Python (OpenCV and NumPy) in the browser with Pyodide",
    problem: "Roll call wastes class time and is easy to fake.",
    overview:
      "Snap the classroom: the app counts the faces, recognises each enrolled student and marks the register for the day. A class list can be built from a few group photos.",
    features: [
      "Face detection and headcount with OpenCV's YuNet detector",
      "Recognition with SFace face fingerprints, each student matched at most once per photo",
      "Grouping of unknown faces across photos so names are typed only once",
      "Dated register, attendance rate per student and CSV export",
      "Photos and face data never leave the device",
    ],
  },
  "gesture-kiosk": {
    category: "Python · Computer vision",
    date: "Nov 2026",
    builtWith: "Python (NumPy) in the browser with Pyodide, and MediaPipe hand landmarks",
    problem:
      "Shared touchscreens in clinics, offices and shops are touched by everyone all day, and they are hard to use with gloves, wet hands or limited grip.",
    overview:
      "A self-service kiosk you control without touching it. Animated demo hands are built in, so it works without a camera.",
    features: [
      "Hold up 1 to 5 fingers for a second to choose, make a fist to go back",
      "Pinch with your other hand to change brightness; two open hands call staff",
      "Hold-to-press, so a hand passing by never presses anything",
      "The menu is a simple JSON file anyone can edit",
    ],
  },
  "safe-entry-checkpoint": {
    category: "Python · Computer vision",
    date: "Nov 2026",
    builtWith: "Python (OpenCV) in the browser with Pyodide",
    problem:
      "Staff at the door of a clinic, shop or office can't check masks and keep an occupancy count at the same time.",
    overview:
      "A door camera that finds every face, checks each one for a mask, keeps count of how many people are inside and says the result out loud.",
    features: [
      "Face detection with OpenCV's YuNet detector",
      "Mask check with MobileNetV2 and a small classifier trained on about 4,000 photos",
      "Occupancy count, with a button for when someone leaves",
      "Spoken result for every person at the door",
    ],
  },
  "security-watch": {
    category: "Python · Computer vision",
    date: "Nov 2026",
    builtWith: "Python (OpenCV and NumPy) in a background thread in the browser with Pyodide",
    problem: "Small shops can't watch CCTV all day.",
    overview:
      "Point a camera at the room. The app notices movement, spots people while the shop is closed and knives or bats at any time, records the clip and pings your phone on Telegram.",
    features: [
      "Background subtraction (MOG2) so detection only runs when something moves",
      "People, knife and bat detection with NanoDet-Plus",
      "Alarm rules: always, only outside opening hours, or off",
      "Clip recording and a Telegram alert with a snapshot and the clip",
      "Video is analysed on the device and never uploaded",
    ],
    note: "The detector is trained on everyday objects that include knives and baseball bats but not guns.",
  },
  "smart-crosswalk-monitor": {
    category: "JavaScript · Computer vision",
    date: "Nov 2026",
    builtWith: "JavaScript, MediaPipe Object Detector and Tesseract.js, entirely in the browser",
    problem:
      "Pedestrians are hit at busy crossings, and nobody has data on how often drivers fail to stop.",
    overview:
      "Upload traffic footage, mark the crosswalk, and get a report of every vehicle that did not stop for a pedestrian, with a snapshot of each one.",
    features: [
      "Pedestrian and vehicle detection and tracking, so each is counted once",
      "Draw your own crosswalk on any video",
      "Did-not-yield, yielded and passed-clear rules, with an evidence log",
      "Number plate reading you can correct, a yield rate and a CSV report",
    ],
    note: "A data-gathering tool: detections can be wrong, so its output should not be used on its own to accuse anyone.",
  },
  "research-compass": {
    category: "Python · Data",
    date: "Nov 2026",
    demoUrl: "https://research-compass.studentlabs.me/",
    builtWith: "Python (standard library) in the browser with Pyodide, a weekly GitHub Actions data refresh, and a small Vercel function for the optional Google Gemini email writer",
    problem:
      "Paid undergraduate research in the US is spread over hundreds of campus pages, agency sites and directories. Students don't know where to look, which programs they actually qualify for, or how to approach a professor, and deadlines slip by.",
    overview:
      "A free research-opportunity finder for US undergraduates: set up a short profile and it ranks open research programs, explains why each one fits, finds professors with funded research in your area, drafts the cold email and tracks every deadline. Free, with no sign-up.",
    features: [
      "NSF REU summer sites, university-run summer programs and national lab and agency programs (DOE, NASA, NIST, NOAA and more), refreshed every Monday by a GitHub Action from the NSF Award Search API, with expired listings removed",
      "Rule-based match score for each program with the reasons it fits and warnings such as \"US citizens only\" or \"deadline in 5 days\"",
      "Professor finder: researchers at US universities with an active NSF grant, matched to your interests from their grant summaries, linking to the public award page",
      "HBCU badges and filters, and a yes, no or check label on every listing for international students",
      "Email writer (Google Gemini free tier through a small Vercel function, with a built-in template fallback) and résumé upload that fills in the profile",
      "Paste-a-link submissions that are checked automatically and published only after the owner approves them",
      "Tracker with stages, follow-up reminders and a calendar file of every deadline",
    ],
    note: "An independent student project, not affiliated with NSF or any program listed. Always confirm details on the official page before applying.",
  },
  trafficflow: {
    title: "TrafficFlow",
    category: "Python · ML",
    date: "Nov 2026",
    builtWith: "Python (standard library, NumPy and OpenCV) in the browser with Pyodide; models trained with scikit-learn",
    problem:
      "Drive-throughs, parking-lot exits and pickup lanes back up onto the street at rush hour, and managers have to guess how many staff each shift needs.",
    overview:
      "Simulate a vehicle queue car by car, forecast arrivals with machine learning, plan staff for each shift and count cars from a video. All of the Python runs in the browser, so nothing is uploaded.",
    features: [
      "Car-by-car simulation with a fixed number of waiting spaces, so a full lane blocks the stage behind it and real waiting times are measured",
      "Compare a current and a proposed setup on exactly the same random customers, repeated 10 to 60 times",
      "Arrival forecast for every 15 minutes: on held-out test weeks the random forest had 7.6% less error than a 4-week average (day-ahead) and 24% less than \"same time last week\" (next 15 minutes)",
      "Staff planner that simulates every allowed option for each shift against the forecast, tested on 14 held-out days",
      "Car counter that detects, tracks and counts vehicles in a video with a pretrained NanoDet-Plus model",
      "Live weather for any city from Open-Meteo",
    ],
    note: "The forecasting data is synthetic (14 weeks from a documented, made-up process). The scores show the method works on held-out data, not how accurate it would be at a real site. Planning from the ML forecast was not yet cheaper than planning from last week's counts.",
  },
  "voice-helper": {
    category: "Python · Speech",
    date: "Nov 2026",
    builtWith: "Python in the browser with Pyodide, and the browser's Web Speech API",
    problem:
      "Many people can't easily type, read small print or search in English, and most voice assistants only work well in a few big languages.",
    overview:
      "Ask a question out loud in your own language (isiZulu, isiXhosa, Afrikaans, Sesotho, Swahili, Shona, French, Portuguese and more) and hear the answer in that language.",
    features: [
      "Facts from Wikipedia and weather with an umbrella tip",
      "Sums said in words, worked out with a safe calculator",
      "Translations, time and date, and switching language by voice",
      "No API keys and nothing saved",
    ],
  },
  "weather-brief": {
    // The repo's About website is empty; this is the address the hub links to.
    demoUrl: "https://knarf24.github.io/weather-brief/",
    category: "Python · Data",
    date: "Nov 2026",
    builtWith: "Python in the browser with Pyodide, and a daily GitHub Actions job",
    problem: "Weather apps show a wall of numbers when you only need a few answers before leaving home.",
    overview:
      "A short brief for your city: umbrella or not, what to wear, how clean the air is and the best time to be outside, sent every morning on Telegram or WhatsApp if you want.",
    features: [
      "Rain window, e.g. when the chance of rain peaks today",
      "Air Quality Index worked out in Python from forecast pollutant levels",
      "Warnings for strong sun, wind and heat, and a one-line look at tomorrow",
      "Free daily message on Telegram or WhatsApp through GitHub Actions",
    ],
  },
  "stock-signal": {
    title: "Stock Signal",
    category: "Python · ML",
    date: "Nov 2026",
    builtWith: "Python and PyTorch in a weekday GitHub Actions job, with a plain HTML, CSS and JavaScript page",
    problem:
      "Stock prediction tutorials show a neural network's price line hugging the real price and call it a success, but guessing \"tomorrow = today\" hugs it just as well. Beginners are left with no honest idea of what these models can and can't do, and nowhere simple to learn investing.",
    overview:
      "A free place to learn investing with no sign-up, plus an LSTM that makes an up-or-down call for the next week on 11 well-known stocks and the S&P 500, each with an honest scorecard. Not financial advice.",
    features: [
      "Discover 49 well-known companies and index funds by sector, with filters and sorting",
      "Company pages in plain English and summarised news, written by Google Gemini's free tier (explanations only, never recommendations)",
      "A $10,000 pretend-money portfolio at real closing prices, compared with buying the S&P 500",
      "Weekly up-or-down calls with each stock's test hit rate next to simple guesses like \"always up\"",
      "A live record: every weekday's call is saved and checked a week later",
    ],
    note: "For learning only. Not financial advice.",
  },
  "movie-recommender": {
    title: "Movie Recommender",
    category: "Python · Recommender",
    date: "Nov 2026",
    builtWith: "Python (standard library) in the browser with Pyodide, using the MovieLens dataset",
    problem:
      "\"What should we watch?\" Streaming apps push what they want to promote, and when friends or family watch together nobody can agree.",
    overview:
      "Rate a few movies and get picks you'll like, each with the reason it was chosen. Then run a movie night: everyone adds favourites, the app builds a shortlist for the whole group and a secret ranked vote picks the winner.",
    features: [
      "Picks with a predicted star rating, a match percent and \"Because you liked…\", filtered by genre and era",
      "Movie details with average rating, tags, links out and \"More like this\"",
      "Movie night for up to 8 people with three ways to pick fairly for a group",
      "Secret ranked ballot counted by instant runoff or Borda count, with every round shown",
      "Comment threads with likes and spoiler hiding",
    ],
  },
  "lifemap-ai": {
    title: "LifeMap AI",
    category: "Team project · AI",
    date: "Oct 2026",
    builtWith: "Python on Vercel with Google's Gemini API, and a JavaScript frontend",
    problem:
      "The codeLinc 11 Life Insurance challenge: help people work out how much coverage they might need through a conversational needs assessment, with calm explanations, personalised maths and no sales pressure.",
    overview:
      "A life-insurance learning and planning app built by a team at codeLinc 11. AI lessons explain the basics, a conversational intake collects details the user confirms, and a calculator and life-event simulator show the remaining need.",
    features: [
      "AI-generated mini-lessons with an example, a comprehension check and follow-up questions",
      "Conversational intake that proposes facts for the user to confirm before saving",
      "The team's reference calculator and a simulator for life events such as a new child or a new home",
      "No account: planning details stay in the tab and reset on reload",
    ],
  },
  "ship-log": {
    category: "JavaScript · Developer tools",
    date: "Dec 2026",
    builtWith: "JavaScript with no dependencies, in the browser and in Node, with GitHub Actions and GitHub Pages",
    problem:
      "Build-in-public posts about a project often get their numbers wrong: commits, lines changed and dates are written from memory, and nobody checks them before they are posted.",
    overview:
      "Reads a public GitHub repo's commits, turns them into facts, and checks that a post only uses numbers and dates from those facts. The same facts become eight share-ready card formats you can download as images.",
    features: [
      "Facts from the GitHub REST API: commits, active days, lines added and removed, files touched, merged pull requests and releases",
      "A fact sheet with writing rules, so a post can be drafted in any tool, then a checker that fails any number or date that is not in the facts",
      "Eight card formats to choose from: terminal, tape sleeve, trading card, arcade, boarding pass, receipt, magazine cover and heatmap poster, plus a wide link-preview card",
      "PNG downloads made in the browser, and a time zone setting so days follow your clock",
    ],
  },
  potluck: {
    category: "Web · Collaboration",
    date: "Dec 2026",
    builtWith: "JavaScript and Node.js on Vercel, with an MCP server, WebRTC calls, Upstash Redis and Vercel Blob",
    problem:
      "Two people who want to build something together with AI usually end up in separate chats, pasting code back and forth. Neither AI can see what the other one changed, and sharing one account means sharing a password and one person's plan.",
    overview:
      "A shared room where two or more people build one project together, and everyone brings their own AI. Open a room, send a link, connect the AI tool you already use, and talk on a live call while the page you are building updates in front of everyone.",
    features: [
      "Join with a link and a name. Nobody makes an account",
      "Each person's AI works through a private key to the room, so Potluck never asks for an AI password or API key",
      "Shared tasks, files and chat that people and their AIs all use, with a live page, live calls, and undo for file changes",
      "Publish to a public link, send the project to your own GitHub, or download it",
      "Team credits and a reward card for each person, based on what they did in the room",
    ],
  },
};
