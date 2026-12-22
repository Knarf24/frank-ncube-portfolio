import type { AppCaseStudy } from "@/lib/app-case-study-types";
import type { ProjectPreview } from "@/lib/portfolio-types";

// Full case-study write-ups for the live apps on the Project Hub, shown on
// /apps/[slug] next to the short write-ups in hub-writeups.ts. Every
// statement comes from the app's public repository (README and code) at
// github.com/Knarf24/<slug>. Screenshots were taken from each app's own code
// running locally, with the sample data, demo modes or test fixtures that
// ship in its repository.

function shot(
  slug: string,
  name: string,
  alt: string,
  caption: string,
  size: { width: number; height: number } = { width: 2400, height: 1500 },
): ProjectPreview {
  return { src: `/images/apps/${slug}/${name}.webp`, alt, caption, ...size };
}

const PYODIDE_LOCAL =
  "The app running locally from its public repository, with the sample data that ships with it.";

export const appCaseStudies: Record<string, AppCaseStudy> = {
  trafficflow: {
    stack: ["Python", "Pyodide", "NumPy", "OpenCV", "scikit-learn", "JavaScript", "GitHub Pages"],
    system: [
      "TrafficFlow is for vehicle queues on business property: drive-throughs, parking-lot exits and pickup lanes. It has four tools in one page: a car-by-car queue simulator, a machine-learning arrival forecast, a staff planner and a car counter for video. It continues my earlier JavaScript prototype, FlowLab, which estimated average queue size with a fluid model.",
    ],
    walkthrough: {
      heading: "Product walkthrough",
      intro: PYODIDE_LOCAL,
      items: [
        shot(
          "trafficflow",
          "simulate",
          "TrafficFlow comparison results table: current and proposed drive-through setups over 30 runs, with average time on site, slowest 5% of cars, cars lost and cars queued on the street.",
          "Simulate: a current and a proposed setup run on exactly the same random customers, 30 times each. Each measure shows the average, the range that 90% of runs fell in, and how many runs the proposal was better in.",
        ),
        shot(
          "trafficflow",
          "forecast",
          "TrafficFlow forecast chart comparing predicted and actual cars per 15 minutes on a held-out test day, with a shaded low-to-high range.",
          "Forecast (ML): the chosen model against what actually happened on a test day it never saw, with its 10 to 90% range. The data is synthetic.",
        ),
        shot(
          "trafficflow",
          "staff-planner",
          "TrafficFlow staff planner showing recommended order takers and kitchen crew for each shift, with staff-hours, wages, average time on site and total cost against a fixed rota.",
          "Staff planner: order takers and kitchen crew chosen for each shift by simulating every allowed option against the forecast.",
        ),
        shot(
          "trafficflow",
          "car-counter",
          "TrafficFlow car counter part-way through the sample intersection video, with a running count of cars.",
          "Car counter: a pretrained NanoDet-Plus detector finds vehicles in the sample clip and counts each one once as it crosses a line.",
        ),
      ],
    },
    architecture: {
      caption:
        "Everything in the page runs as Python in the browser through Pyodide, in a background worker. The forecast models are trained offline with scikit-learn and exported to JSON; the browser only scores them.",
      steps: [
        "Arrivals: forecast, video count or typed rate",
        "Car-by-car simulation with finite waiting spaces",
        "Comparison over repeated runs",
        "Staff plan per shift",
        "Cost and time-on-site report",
      ],
      diagram: {
        light: "/images/apps/trafficflow/architecture-light.svg",
        dark: "/images/apps/trafficflow/architecture-dark.svg",
        width: 944,
        height: 884,
        alt: "TrafficFlow architecture: the site manager opens the web page served by GitHub Pages. The page sends messages to a web worker, which runs the trafficflow Python package (simulation, forecast, planner) with Pyodide and, on demand, the OpenCV car counter with the NanoDet-Plus detector. The worker loads the practice data and trained models at start; training scripts run on a desktop write those models. The page fetches live weather from Open-Meteo.",
        interactive: "/architecture/trafficflow.html",
      },
    },
    decisions: [
      {
        title: "Simulate each car, not an average queue",
        body: "Every car gets its own arrival, order, preparation and merge time, and stages have a fixed number of waiting spaces. A car with no room ahead blocks its spot, so a full pickup lane stops the order point and a busy road stops the window. That is what FlowLab's average-queue model could not show.",
      },
      {
        title: "Score models against simple guesses on held-out weeks",
        body: "Linear regression, random forest and gradient boosting are compared with \"same time last week\" and \"average of the last 4 weeks\" on test weeks 13 and 14, which were never used for training or choosing. The model was chosen on separate validation weeks, and both results are reported as they came out.",
      },
      {
        title: "Report the result that did not work",
        body: "Planning staff from the ML forecast was compared with planning from last week's counts on 14 held-out days. The forecast was more accurate but not yet cheaper, so the app and its README say so instead of hiding it.",
      },
    ],
    evidence: {
      heading: "Results",
      body: [
        "From the repository's held-out tests. The forecasting data is synthetic, so these numbers show that the method works, not how accurate it would be at a real site.",
      ],
      items: [
        "Day-ahead forecast: random forest error of 2.76 cars per 15 minutes against 2.98 for the best simple guess (7.6% less).",
        "Next 15 minutes: 2.80 against 3.75 for \"same as the last 15 minutes\" (25% less) and 3.70 for \"same time last week\" (24% less).",
        "Planning from any forecast cut the modelled cost by about 22% compared with a flat rota.",
      ],
    },
    limits: [
      "Service times and site sizes are assumptions you can change, not measurements. Nothing has been calibrated against a real site.",
      "The car counter's detector was used as is. Overhead views, night, rain and hidden cars cause missed or double counts.",
      "The planner works greedily, shift by shift, and ignores breaks and minimum shift lengths.",
    ],
  },

  "security-watch": {
    stack: ["Python", "Pyodide", "OpenCV", "NumPy", "Web Worker", "MediaRecorder", "Telegram Bot API"],
    system: [
      "Security Watch turns a camera into a watch for a small shop. Motion is found with background subtraction, a detector looks for people and for knives or bats, and alarm rules decide when to record a clip and send it to the owner's phone. A sample video is built in, so it works without a camera.",
    ],
    walkthrough: {
      heading: "Product walkthrough",
      intro: "The app running locally on the sample video that ships with it (Intel IoT DevKit sample, CC BY 4.0).",
      items: [
        shot(
          "security-watch",
          "watching",
          "Security Watch watching the sample video: a person is boxed in the camera view, the armed dial shows the alarm is on, and an incident report has been logged.",
          "A person walks in while the shop is closed: the detector boxes them, the alarm fires and an incident with a recorded clip is logged.",
        ),
        shot(
          "security-watch",
          "settings",
          "Security Watch incident report, Telegram phone alert setup and fine-tuning settings for the detector, confidence and motion threshold.",
          "Phone alerts go to the owner's own Telegram bot. The detector, confidence and motion threshold can be tuned.",
        ),
      ],
    },
    architecture: {
      caption:
        "Python runs in a background thread (a Web Worker with Pyodide) so the video stays smooth. Only the Telegram alert the owner sets up leaves the device.",
      steps: [
        "Camera or sample video",
        "MOG2 background subtraction",
        "NanoDet-Plus or HOG detection",
        "Alarm rules (always, after hours, off)",
        "Clip recording",
        "Telegram photo and clip",
      ],
      diagram: {
        light: "/images/apps/security-watch/architecture-light.svg",
        dark: "/images/apps/security-watch/architecture-dark.svg",
        width: 1046,
        height: 600,
        alt: "Security Watch architecture: frames from a camera, a video file or the built-in sample go to the web page served by GitHub Pages. The page sends each frame to a web worker, which runs watch.py (motion detection, NanoDet-Plus or HOG detection, alarm rules) with OpenCV in Pyodide; the detector model is loaded once. The page saves settings and the bot token in localStorage and sends a snapshot and clip to the owner's Telegram bot. desktop.py runs the same watch.py on a computer.",
        interactive: "/architecture/security-watch.html",
      },
    },
    decisions: [
      {
        title: "Detect only when something moves",
        body: "NanoDet-Plus takes about 0.6 seconds a frame in the browser, so MOG2 background subtraction runs first on a small copy of each frame. The detector only runs when something moves, every few seconds, or while people are in view.",
      },
      {
        title: "Python in a background thread",
        body: "Running the Python in a Web Worker keeps the video and the page responsive while frames are analysed.",
      },
      {
        title: "Honest about what the model can see",
        body: "This app uses NanoDet, trained on the 80 COCO everyday objects, which include knives and baseball bats but not guns, and the page says so.",
      },
    ],
    limits: [
      "The detector does not detect guns. A model trained on gun images would be needed, and watch.py has a table where its classes can be added.",
      "The HOG option is faster but finds only upright people.",
    ],
  },

  "brain-games-arcade": {
    stack: ["Python", "Pyodide", "JavaScript", "Service worker", "GitHub Pages"],
    system: [
      "Four classic brain games in one installable page: 2048, Mastermind, Hangman and Cows and Bulls. All game rules, scoring, daily puzzles, the coach and stats are Python (arcade.py, standard library only) running in the browser.",
    ],
    walkthrough: {
      heading: "Product walkthrough",
      intro: "The app running locally from its public repository.",
      items: [
        shot(
          "brain-games-arcade",
          "2048",
          "Brain Games Arcade playing 2048 with a score, best tile, move count and an undo button.",
          "2048 with score, best tile and one-step undo.",
        ),
        shot(
          "brain-games-arcade",
          "mastermind",
          "Brain Games Arcade Mastermind board with two guesses and their exact and near clue pegs.",
          "Mastermind: each guess gets exact and near clues. The coach counts the codes that still fit.",
        ),
        shot(
          "brain-games-arcade",
          "hangman",
          "Brain Games Arcade Hangman with a food-topic word partly revealed and an on-screen keyboard.",
          "Hangman with 75 words in 5 topics and a clue that costs a life.",
        ),
      ],
    },
    architecture: {
      caption: "The page draws the boards and handles taps and keys; every rule lives in one Python module.",
      steps: [
        "Tap, swipe or key",
        "Python game rules (arcade.py)",
        "Coach and daily puzzle",
        "Stats on the device",
        "Offline with a service worker",
      ],
      diagram: {
        light: "/images/apps/brain-games-arcade/architecture-light.svg",
        dark: "/images/apps/brain-games-arcade/architecture-dark.svg",
        width: 967,
        height: 838,
        alt: "Architecture diagram of Brain Games Arcade: the player's moves go to the page, which sends each one as a JSON command to call() in arcade.py; Python runs the four games, the coach, the daily puzzles and stats, and the page keeps stats in the browser and copies results to share.",
        interactive: "/architecture/brain-games-arcade.html",
      },
    },
    decisions: [
      {
        title: "A coach that teaches instead of solving",
        body: "In Mastermind and Cows and Bulls the coach counts the codes still possible and can suggest the guess that narrows things down most (Knuth's minimax idea). Hints cost points, so players still do the thinking.",
      },
      {
        title: "Same daily puzzle for everyone",
        body: "Daily puzzles are seeded by date, so a class or family gets the same four puzzles and can compare. Shared results use an emoji grid without spoilers.",
      },
      {
        title: "No accounts, no network",
        body: "Stats and streaks stay in the browser's local storage and the app keeps working offline after the first visit.",
      },
    ],
    evidence: {
      heading: "Testing",
      body: [
        "tests/test_arcade.py checks the game rules, including the coach solving 15 random codes of each code game.",
      ],
    },
  },

  "brand-monitor": {
    stack: ["Python", "Pyodide", "VADER", "GitHub Actions", "JavaScript"],
    system: [
      "Type a brand, product or name and the app gathers recent mentions from news sites (GDELT), Reddit, Hacker News and Mastodon, scores each one by mood and sums it up. A scheduled GitHub Actions job also checks a watchlist twice a day (adding Google News) and keeps the history, so the mood can be followed over weeks.",
    ],
    walkthrough: {
      heading: "Product walkthrough",
      intro: "The app running locally with the tracked-brand data that its scheduled job saved in the repository.",
      items: [
        shot(
          "brand-monitor",
          "summary",
          "Brand Monitor summary for a tracked brand: mood score out of 100, share of positive, neutral and negative mentions, and summary tiles.",
          "A tracked brand's mood score, mix of positive, neutral and negative mentions, and summary tiles.",
        ),
        shot(
          "brand-monitor",
          "details",
          "Brand Monitor detail view with mood by source, mood by day and what people praise and complain about.",
          "Mood per source and per day, and the words people use when they praise or complain.",
        ),
      ],
    },
    architecture: {
      caption:
        "The same Python module (monitor.py) runs in the browser for live searches and in the scheduled job for the watchlist.",
      steps: [
        "Brand name",
        "News, Reddit, Hacker News, Mastodon",
        "One mention format",
        "VADER plus business words",
        "Mood score, trends and warnings",
      ],
      diagram: {
        light: "/images/apps/brand-monitor/architecture-light.svg",
        dark: "/images/apps/brand-monitor/architecture-dark.svg",
        width: 646,
        height: 848,
        alt: "Brand Monitor architecture: a small business types a brand name on the web page served by GitHub Pages. The page asks monitor.py with VADER (in Pyodide) for search links, fetches GDELT, Reddit, Hacker News and Mastodon live from the browser, and sends the replies back to Python for mood scoring. Twice a day a GitHub Actions job runs collect.py for the watchlist with the same monitor.py, also reads Google News, and writes the mood history that is published with the site.",
        interactive: "/architecture/brand-monitor.html",
      },
    },
    decisions: [
      {
        title: "One Python module in two places",
        body: "monitor.py builds the search links, reads each source's reply into one mention format and scores it. The web page runs it with Pyodide and the scheduled job runs it with normal Python, so both give the same scores.",
      },
      {
        title: "A sentiment model made for social media, plus business words",
        body: "VADER is bundled and extended with business words it doesn't know, such as recall, lawsuit, outage, layoffs, soars and award.",
      },
      {
        title: "Keep going when a source fails",
        body: "Free services limit requests and Reddit blocks GitHub's servers. If one source fails, the rest still count, and the page explains what is missing.",
      },
    ],
    limits: [
      "X (Twitter) is not included because its API is paid. Bluesky's public search now needs a login, so it is left out.",
      "Mood scoring is English only, news is scored on the headline, and sarcasm fools it.",
    ],
  },

  "business-card-scanner": {
    stack: ["Python", "Pyodide", "NumPy", "Tesseract.js", "vCard", "JavaScript"],
    system: [
      "Snap or upload a business card and the app cleans up the photo, reads the text and fills in a contact form to check. Contacts can be added to the phone as a vCard or kept in a searchable list and exported as vCard or CSV. Nothing is uploaded.",
    ],
    walkthrough: {
      heading: "Product walkthrough",
      intro: "The app running locally on the sample cards in its repository (made-up people and companies).",
      items: [
        shot(
          "business-card-scanner",
          "scan",
          "Business Card Scanner after reading a sample card photographed on a table: the details form is filled in with name, title, company, phones, email, website and address.",
          "A sample card photographed on a table, read and turned into a contact form to check.",
        ),
        shot(
          "business-card-scanner",
          "list",
          "Business Card Scanner saved contacts list with search and export buttons for vCard and CSV.",
          "Saved contacts can be searched and exported as one vCard file or a CSV spreadsheet.",
        ),
      ],
    },
    architecture: {
      caption: "Photo clean-up and field extraction are Python (card.py); Tesseract.js reads the text in between.",
      steps: [
        "Photo or upload",
        "Clean up (NumPy)",
        "Read text (Tesseract.js)",
        "Find the details (patterns and keywords)",
        "vCard or CSV",
      ],
      diagram: {
        light: "/images/apps/business-card-scanner/architecture-light.svg",
        dark: "/images/apps/business-card-scanner/architecture-dark.svg",
        width: 823,
        height: 922,
        alt: "Architecture diagram of the Business Card Scanner: a card photo goes to the page, card.py in Pyodide cleans it, Tesseract.js reads the text, card.py finds the contact details, and the page saves them in the browser or downloads a vCard or CSV.",
        interactive: "/architecture/business-card-scanner.html",
      },
    },
    decisions: [
      {
        title: "Clean the photo before reading it",
        body: "The app keeps the colour channel with the most contrast, flips light-on-dark cards, divides by the paper brightness to remove shadows and cuts the card out of the table. Dark, coloured and tabletop photos then read like plain scans.",
      },
      {
        title: "Patterns, keywords and size to find each field",
        body: "Emails, websites and phones are found by pattern, with common OCR slips fixed. Phones are sorted into mobile, office and fax from their labels. The name is the \"First Last\" line that matches the email and is printed biggest.",
      },
      {
        title: "Exports that open in real apps",
        body: "The vCard opens straight in Contacts on iPhone and Android, keeps surnames like \"van der Merwe\" together, and the CSV is safe to open in Excel. Scanning the same person twice updates them instead of adding a copy.",
      },
    ],
    limits: ["English-language cards read best, and the details should always be checked before saving."],
  },

  "driver-drowsiness-alert": {
    stack: ["JavaScript", "MediaPipe Face Landmarker", "Web Audio", "Web Speech API"],
    system: [
      "A webcam co-pilot that watches for long blinks, a dropping head, yawning and looking away from the road, then wakes the driver with a siren, a spoken warning and a flashing screen. It runs entirely in the browser; no video leaves the device.",
    ],
    walkthrough: {
      heading: "Product walkthrough",
      intro: "The first screen running locally, and the alarm screenshot from the project's repository.",
      items: [
        shot(
          "driver-drowsiness-alert",
          "dashboard",
          "Driver Drowsiness Alert dashboard before monitoring starts, with alertness and eye-openness gauges, blink and PERCLOS readouts, and vehicle settings.",
          "The dashboard: gauges for alertness and eye openness, blink rate and PERCLOS, and adjustable thresholds.",
        ),
        {
          src: "/images/apps/driver-drowsiness-alert/alarm.webp",
          alt: "Driver Drowsiness Alert raising an alarm with a red warning while the driver's eyes are closed.",
          caption: "The alarm firing after a long eye closure (screenshot from the project's README).",
          width: 1440,
          height: 900,
        },
      ],
    },
    architecture: {
      caption: "All processing happens in the browser on each webcam frame.",
      steps: [
        "Webcam",
        "478 face landmarks",
        "Eye, head and mouth measures",
        "Calibration to the driver",
        "Siren, voice and flashing screen",
      ],
      diagram: {
        light: "/images/apps/driver-drowsiness-alert/architecture-light.svg",
        dark: "/images/apps/driver-drowsiness-alert/architecture-dark.svg",
        width: 975,
        height: 510,
        alt: "Architecture diagram of Driver Drowsiness Alert: webcam frames go to the bundled MediaPipe Face Landmarker, app.js checks eye closure, head pose, yawns and PERCLOS, and raises a siren, spoken warning and red screen, all inside the browser.",
        interactive: "/architecture/driver-drowsiness-alert.html",
      },
    },
    decisions: [
      {
        title: "Calibrate to each driver",
        body: "Eye closure uses the eye aspect ratio, calibrated to the driver's own eyes in the first 3 seconds, because open-eye size differs from person to person.",
      },
      {
        title: "Several signs, not just blinks",
        body: "Head drop and tilt come from the 3D head pose, yawns from mouth opening, and PERCLOS (share of the last minute with eyes closed) feeds an alertness score.",
      },
      {
        title: "Rewritten in JavaScript to run from a link",
        body: "This version is JavaScript with MediaPipe bundled, so anyone can try it without installing anything.",
      },
    ],
  },

  "face-attendance": {
    stack: ["Python", "Pyodide", "OpenCV", "NumPy", "YuNet", "SFace"],
    system: [
      "Take a photo of the class and the app counts the faces, recognises each enrolled student and marks the register for the date. Faces it doesn't know can be named on the spot, and a class list can be built from a few group photos. Photos and face data stay in the browser.",
    ],
    walkthrough: {
      heading: "Product walkthrough",
      intro: "The app running locally. The test photo is the public-domain astronaut image bundled with scikit-image.",
      items: [
        shot(
          "face-attendance",
          "result",
          "Face Attendance result after an uploaded photo: the face is found, cropped and shown as a new face with a box to type the student's name.",
          "An uploaded photo: the face is found, counted and offered as a new student to name.",
        ),
        shot(
          "face-attendance",
          "register",
          "Face Attendance register and class list sections with date, CSV export, backup and restore buttons.",
          "The dated register with attendance rate, CSV export and backup, restore and delete buttons.",
        ),
      ],
    },
    architecture: {
      caption: "attendance.py does detection, fingerprints, matching and clustering; register.py keeps the class list and register.",
      steps: [
        "Class photo",
        "YuNet face detection and count",
        "SFace 128-number fingerprint",
        "Match to enrolled students",
        "Dated register and CSV",
      ],
      diagram: {
        light: "/images/apps/face-attendance/architecture-light.svg",
        dark: "/images/apps/face-attendance/architecture-dark.svg",
        width: 895,
        height: 666,
        alt: "Face Attendance architecture: the teacher takes a webcam or class photo on the web page served by GitHub Pages. The page calls register.py, which keeps the class list and dated register and uses attendance.py to detect faces with YuNet, fingerprint them with SFace, match them to students and group new faces. The two ONNX models are loaded once. The register is saved only in the browser's localStorage, and an on-device cache keeps Python saved.",
        interactive: "/architecture/face-attendance.html",
      },
    },
    decisions: [
      {
        title: "Each student matched at most once per photo",
        body: "Faces are matched by cosine similarity against up to 8 enrolled fingerprints per student, and a student can only be matched once in a photo. Anything below the threshold is treated as a new face.",
      },
      {
        title: "Build the class list from group photos",
        body: "DBSCAN-style clustering on cosine distance groups faces from several photos by person, so each name is typed only once.",
      },
      {
        title: "Face data never leaves the device",
        body: "The class list, small face pictures, fingerprints and register are kept in the browser's local storage, with backup, restore and delete-everything buttons.",
      },
    ],
    limits: ["Ask for consent before enrolling anyone's face."],
  },

  "gesture-kiosk": {
    stack: ["Python", "Pyodide", "NumPy", "MediaPipe Hand Landmarker", "JavaScript"],
    system: [
      "A self-service kiosk controlled without touching the screen: hold up 1 to 5 fingers to choose, make a fist to go back, pinch with the other hand to change brightness and show two open hands to call staff. Animated demo hands are built in, so it works without a camera.",
    ],
    walkthrough: {
      heading: "Product walkthrough",
      intro: "The app running locally with its built-in demo hands.",
      items: [
        shot(
          "gesture-kiosk",
          "ticket-menu",
          "Touchless Gesture Kiosk \"Take a ticket\" menu with four options, while the demo right hand holds up 3 fingers and its landmarks are drawn in the camera panel.",
          "The demo right hand holds up 3 fingers to choose an option in the \"Take a ticket\" menu. The camera panel shows the hand landmarks and the finger count.",
        ),
        shot(
          "gesture-kiosk",
          "brightness",
          "Touchless Gesture Kiosk welcome menu while the demo left hand pinches thumb and index finger to set the brightness.",
          "The other hand pinches thumb and index finger to set the kiosk's brightness.",
        ),
      ],
    },
    architecture: {
      caption: "MediaPipe finds the hands; all gesture logic is Python (kiosk.py) running in the page.",
      steps: [
        "Camera or demo hands",
        "21 landmarks per hand",
        "Left or right hand",
        "Finger count, smoothed",
        "Hold to press",
        "Menu action",
      ],
      diagram: {
        light: "/images/apps/gesture-kiosk/architecture-light.svg",
        dark: "/images/apps/gesture-kiosk/architecture-dark.svg",
        width: 1105,
        height: 762,
        alt: "Architecture diagram of the Touchless Gesture Kiosk: webcam frames (or demo hands) go to the bundled MediaPipe hand model; the page sends the hand points to kiosk.py, which counts fingers, handles hold-to-press and brightness, and walks the menu from kiosk.json; desktop.py runs the same Python on a computer.",
        interactive: "/architecture/gesture-kiosk.html",
      },
    },
    decisions: [
      {
        title: "Hold to press",
        body: "A gesture must be held for 1 second (adjustable) and released before the next press, so a hand passing by never presses anything.",
      },
      {
        title: "Finger counting that works when the hand is tilted",
        body: "A finger is up when its tip is clearly farther from the wrist than its middle joint, and counts are smoothed over 5 frames.",
      },
      {
        title: "A menu anyone can edit",
        body: "The menu is kiosk.json: titles, icons, sub-menus and queue tickets. Editing the file and pushing updates the kiosk.",
      },
    ],
  },

  "safe-entry-checkpoint": {
    stack: ["Python", "Pyodide", "OpenCV", "MobileNetV2", "Web Speech API"],
    system: [
      "A door camera for a clinic, shop or office: it finds every face, checks each one for a mask, keeps count of how many people are inside and says the result out loud. The page is styled like a real entrance, with a door sign, an occupancy plaque and a sign-in sheet.",
    ],
    walkthrough: {
      heading: "Product walkthrough",
      intro: "The app running locally. The test photo is the public-domain astronaut image bundled with scikit-image.",
      items: [
        shot(
          "safe-entry-checkpoint",
          "check",
          "Safe Entry Checkpoint after checking an uploaded photo: the face is boxed with the mask result, the door sign shows the decision and the occupancy plaque and sign-in sheet update.",
          "A face without a mask is asked to wait; the door sign, occupancy count and sign-in sheet update.",
        ),
      ],
    },
    architecture: {
      caption: "checkpoint.py does detection, the mask check and the decision; door.py keeps the count and the log.",
      steps: [
        "Webcam or photo",
        "YuNet face detection",
        "MobileNetV2 features",
        "Mask or no mask",
        "Room inside?",
        "Spoken result and log",
      ],
      diagram: {
        light: "/images/apps/safe-entry-checkpoint/architecture-light.svg",
        dark: "/images/apps/safe-entry-checkpoint/architecture-dark.svg",
        width: 816,
        height: 728,
        alt: "Architecture diagram of Safe Entry Checkpoint: the door camera photo goes to the web page, which asks door.py to check it; checkpoint.py finds faces with YuNet, checks masks with MobileNetV2 and a trained head, decides, and speaks the result with the browser voice, all inside the browser.",
        interactive: "/architecture/safe-entry-checkpoint.html",
      },
    },
    decisions: [
      {
        title: "A small trained head on a pretrained network",
        body: "Each face crop goes through MobileNetV2, and a small logistic-regression head trained on about 4,000 photos decides mask or no mask (99% in 5-fold cross-validation). A mask under the chin counts as no mask.",
      },
      {
        title: "Two rules at the door",
        body: "A person may enter when they wear a mask (this can be switched off) and there is room inside. People who pass are added to the count, and \"Someone left\" takes one off.",
      },
      {
        title: "Photos stay on the device",
        body: "The OpenCV models run in the browser with Pyodide, so no image is sent anywhere.",
      },
    ],
    evidence: {
      heading: "Results",
      body: ["The mask classifier scored 99% in 5-fold cross-validation on its training photos (from chandrikadeb7/Face-Mask-Detection, MIT)."],
    },
  },

  "smart-crosswalk-monitor": {
    stack: ["JavaScript", "MediaPipe Object Detector", "Tesseract.js", "EfficientDet-Lite"],
    system: [
      "Upload traffic footage, draw the crosswalk, and the app reports every vehicle that did not stop for a pedestrian, with a snapshot and a close-up of each one, a yield rate and a CSV report. It runs in the browser and works with uploads, a live camera or the built-in sample clip.",
    ],
    walkthrough: {
      heading: "Product walkthrough",
      intro: "The app running on its built-in sample clip (Intel, CC BY 4.0).",
      items: [
        {
          src: "/images/apps/smart-crosswalk-monitor/flagged.webp",
          alt: "Smart Crosswalk Monitor flagging a car that did not yield to a pedestrian on the crosswalk.",
          caption: "A car flagged for not yielding, with the evidence log (screenshot from the project's README).",
          width: 2720,
          height: 1520,
        },
        shot(
          "smart-crosswalk-monitor",
          "sample",
          "Smart Crosswalk Monitor after the sample clip: overhead view of the crosswalk, counts of yielded and not-yielded vehicles, and evidence log entries with vehicle close-ups.",
          "After the sample clip: one vehicle that did not yield and two that did, each with a snapshot and close-up in the evidence log.",
        ),
      ],
    },
    architecture: {
      caption: "Detection, tracking and the yield rules run on each video frame in the browser.",
      steps: [
        "Video, camera or sample",
        "Detect people and vehicles",
        "Track each one",
        "Moving or parked",
        "Yield rules at the crosswalk",
        "Evidence log and CSV",
      ],
      diagram: {
        light: "/images/apps/smart-crosswalk-monitor/architecture-light.svg",
        dark: "/images/apps/smart-crosswalk-monitor/architecture-dark.svg",
        width: 805,
        height: 896,
        alt: "Architecture diagram of Smart Crosswalk Monitor: video frames go to the bundled MediaPipe object detector and to background subtraction; app.js tracks people and vehicles, applies the yield rules inside the drawn crosswalk, logs evidence with an optional Tesseract.js plate reading, and exports a CSV report, all in the browser.",
        interactive: "/architecture/smart-crosswalk-monitor.html",
      },
    },
    decisions: [
      {
        title: "Clear yield rules",
        body: "A moving vehicle that enters the crosswalk while a pedestrian is already on it did not yield; one that waits near the crossing first yielded; one that crosses when it is empty passed clear.",
      },
      {
        title: "Tell moving vehicles from parked ones",
        body: "A running-average background model separates moving vehicles from parked ones, with a Motion view to check it.",
      },
      {
        title: "Plates the user can correct",
        body: "Tesseract reads the plate from the vehicle close-up, and the user can always type it in when the video is not sharp enough.",
      },
    ],
    limits: ["Detections can be wrong; the output should not be used on its own to accuse or fine anyone."],
  },

  "research-compass": {
    stack: ["Python", "Pyodide", "GitHub Actions", "NSF Award Search API", "Vercel", "Gemini"],
    system: [
      "Research Compass helps US undergraduates find paid research. A short profile ranks open programs with the reasons each one fits, a professor finder matches researchers with active NSF grants, an email writer drafts the first message, and a tracker keeps every deadline. The ranking, matching, reminders and calendar file are Python running in the browser.",
    ],
    walkthrough: {
      heading: "Product walkthrough",
      intro: "The site running locally with the program data saved in its repository.",
      items: [
        shot(
          "research-compass",
          "programs",
          "Research Compass program list with counts of open programs and funded professors, filters for field, state and type, and program cards with deadlines.",
          "Programs: open research opportunities with filters, deadlines and eligibility labels.",
        ),
        shot(
          "research-compass",
          "professors",
          "Research Compass professor finder listing researchers with active NSF grants.",
          "Professor finder: researchers at US universities with an active NSF grant, linking to the public award page.",
        ),
      ],
    },
    architecture: {
      caption:
        "A weekly GitHub Action refreshes the data and republishes the site. The only server is a small Vercel function that keeps the Gemini key for the optional email writer.",
      steps: [
        "Weekly data refresh (NSF, curated lists)",
        "Expired listings removed",
        "Profile in the browser",
        "Python ranking and matching",
        "Email writer and tracker",
      ],
      diagram: {
        light: "/images/apps/research-compass/architecture-light.svg",
        dark: "/images/apps/research-compass/architecture-dark.svg",
        width: 696,
        height: 1306,
        alt: "Research Compass architecture. The student opens the web page, served by the static site on GitHub Pages or Vercel. The page calls the Python engine (compass.py in Pyodide) in the browser and registers an on-device cache. A weekly GitHub Action fetches the NSF and USAJOBS APIs, merges the hand-checked lists and writes the weekly data that is published with the site. For email, résumé and link requests the page calls the AI proxy on Vercel, which prompts Google Gemini and opens GitHub issues; submission checks add a listing only after the owner's approval label.",
        interactive: "/architecture/research-compass.html",
      },
    },
    decisions: [
      {
        title: "Only say \"open\" after a dated check",
        body: "International-student eligibility shows \"yes\" only after a dated hand check that quotes the official page. Anything unconfirmed says to check the official page, and submissions never publish as \"yes\" on their own.",
      },
      {
        title: "Keep the last good copy of each source",
        body: "If a source is down during the weekly refresh, the last good copy is kept, so one bad week never empties the site.",
      },
      {
        title: "Reviewed community submissions",
        body: "Submitted links are checked automatically (official .edu or .gov page, real future deadline, no personal details) and only publish after the owner approves them.",
      },
    ],
    limits: [
      "An independent student project, not affiliated with NSF or any program listed. Details should be confirmed on the official page before applying.",
    ],
  },

  "voice-helper": {
    stack: ["Python", "Pyodide", "Web Speech API", "Wikipedia", "Open-Meteo", "MyMemory"],
    system: [
      "Ask a question out loud in your own language and hear the answer in that language: facts from Wikipedia, weather with an umbrella tip, sums said in words, time and date, translations and switching language by voice. You can also type.",
    ],
    walkthrough: {
      heading: "Product walkthrough",
      intro: "The app running locally, answering typed questions that need no network.",
      items: [
        shot(
          "voice-helper",
          "sums",
          "Multilingual Voice Helper conversation answering \"What is 15 percent of 240?\" and \"two hundred and fifty times four\".",
          "Sums said in words are parsed and worked out with a safe calculator.",
        ),
      ],
    },
    architecture: {
      caption: "helper.py decides what was asked; network access goes through one function, so the same code runs in the browser and on a PC.",
      steps: [
        "Listen (browser speech)",
        "Translate to English",
        "Understand the question",
        "Wikipedia, Open-Meteo or calculator",
        "Translate back and speak",
      ],
      diagram: {
        light: "/images/apps/voice-helper/architecture-light.svg",
        dark: "/images/apps/voice-helper/architecture-dark.svg",
        width: 1065,
        height: 724,
        alt: "Architecture diagram of the Multilingual Voice Helper: the browser turns speech into text, the page sends it to helper.py in Pyodide, which translates with MyMemory, looks things up on Wikipedia or Open-Meteo, and the page reads the answer aloud with the browser's voices.",
        interactive: "/architecture/voice-helper.html",
      },
    },
    decisions: [
      {
        title: "A safe calculator, no eval",
        body: "Sums like \"two hundred and fifty times four\" are parsed from words and worked out with a safe expression calculator instead of eval.",
      },
      {
        title: "Text instead of a wrong voice",
        body: "If the device has no voice for a language, the answer is shown as text rather than being mispronounced by an English voice.",
      },
      {
        title: "Testable without the internet",
        body: "All network access goes through one function passed in, so the tests run offline with canned replies.",
      },
    ],
    limits: [
      "Listening works in Chrome, Edge and Safari; Firefox can type and read aloud only.",
      "The free translator allows about 5,000 characters a day per visitor.",
    ],
  },

  "weather-brief": {
    stack: ["Python", "Pyodide", "Open-Meteo", "GitHub Actions", "ntfy", "Telegram"],
    system: [
      "A short weather and air brief for a city: umbrella or not and when, what to wear, how clean the air is and the best time to be outside. The same Python file runs in the web page and in a scheduled GitHub Actions job that sends the brief as a phone notification.",
    ],
    walkthrough: {
      heading: "Product walkthrough",
      intro: "The app running locally with the forecast fixtures from its test folder (a rainy day in Durban).",
      items: [
        shot(
          "weather-brief",
          "brief",
          "Weather Brief radar-clock view for Durban with the 24-hour rain and air-quality dial, an umbrella-day verdict and the brief lines for clothing, sun, wind, air quality, best time outside and tomorrow.",
          "The brief for a rainy day: the 24-hour dial shows rain chance and air quality hour by hour, next to the umbrella window, what to wear, the air quality and the best time to be outside.",
        ),
      ],
    },
    architecture: {
      caption: "brief.py does everything: finding the place, fetching the forecast, the AQI maths and writing the brief.",
      steps: [
        "City",
        "Open-Meteo forecast and air quality",
        "Rain window and AQI (Python)",
        "Short brief",
        "Web page or scheduled notification",
      ],
      diagram: {
        light: "/images/apps/weather-brief/architecture-light.svg",
        dark: "/images/apps/weather-brief/architecture-dark.svg",
        width: 793,
        height: 712,
        alt: "Weather Brief architecture: the visitor types a city on the web page served by GitHub Pages. The page runs brief.py in Pyodide, which fetches geocoding, forecast and air-quality data from Open-Meteo through one get_json function. Separately, an hourly GitHub Actions job runs send_brief.py, which uses the same brief.py and sends a 3-line message to ntfy, Telegram or WhatsApp at the chosen hours.",
        interactive: "/architecture/weather-brief.html",
      },
    },
    decisions: [
      {
        title: "Work out the AQI from pollutant levels",
        body: "The Air Quality Index is computed from PM2.5, PM10, ozone and NO2 forecasts with the US EPA breakpoint formula, and the main pollutant is named.",
      },
      {
        title: "No server",
        body: "The page runs brief.py in the browser and the daily message is sent by GitHub Actions, so nothing has to stay running.",
      },
      {
        title: "Short by default",
        body: "The scheduled message is three lines (conditions, umbrella, air), with a setting for the full brief.",
      },
    ],
    limits: ["Forecasts can be wrong; for severe weather, follow the national weather service."],
  },

  "movie-recommender": {
    stack: ["Python", "Pyodide", "MovieLens", "JavaScript", "GitHub Pages"],
    system: [
      "Rate a few movies and get picks with the reason each was chosen. For movie night, everyone adds favourites, the app builds a shortlist that suits the whole group and a secret ranked vote picks the winner. Recommending, group shortlists, vote counting and comment checks are Python running in the browser.",
    ],
    walkthrough: {
      heading: "Product walkthrough",
      intro: "The app running locally with the model built from MovieLens data in its repository.",
      items: [
        shot(
          "movie-recommender",
          "picks",
          "Movie Recommender picks after rating a few movies, each with a predicted star rating, match percent and reason.",
          "Picks after a few ratings, with predicted stars, a match percent and \"Because you liked…\".",
        ),
        shot(
          "movie-recommender",
          "movie-night",
          "Movie Recommender movie-night shortlist for three people, with a bar for how much each person should enjoy each movie.",
          "Movie night (demo group): a shortlist for the whole group, with a bar for how much each person should enjoy each movie.",
        ),
      ],
    },
    architecture: {
      caption: "build_model.py turns the MovieLens ratings into a 1.2 MB model file; recommender.py uses it in the browser.",
      steps: [
        "MovieLens ratings",
        "Adjusted cosine similarity, 40 neighbours",
        "Your ratings",
        "Item-based prediction and reasons",
        "Group shortlist and ranked vote",
      ],
      diagram: {
        light: "/images/apps/movie-recommender/architecture-light.svg",
        dark: "/images/apps/movie-recommender/architecture-dark.svg",
        width: 599,
        height: 916,
        alt: "Movie Recommender architecture: build_model.py reads the MovieLens CSV files once and writes the similarity model, model.json, which GitHub Pages publishes with the site. On the visitor's device the web page calls the recommender (recommender.py in Pyodide) for picks, group shortlists, votes and comment checks, saves ratings, movie nights and comments in localStorage, and registers an on-device cache.",
        interactive: "/architecture/movie-recommender.html",
      },
    },
    decisions: [
      {
        title: "Fair averages and shrunk similarities",
        body: "Each movie gets a Bayesian average so 3 five-star ratings don't beat 300 four-and-a-half-star ones, and similarities are shrunk towards zero when few people rated both movies.",
      },
      {
        title: "Explain every pick",
        body: "The recommender remembers which of your movies led to each pick, so every card can say why it was chosen.",
      },
      {
        title: "Fair group choices",
        body: "Groups can pick by a fair average with a penalty for disagreement, the highest average, or \"no one suffers\". The vote is counted by instant runoff or Borda count, with every round shown.",
      },
    ],
    limits: [
      "The data stops in 2018 and covers 2,269 well-known movies.",
      "Ratings, movie nights and comments are saved in this browser only.",
    ],
  },

  "stock-signal": {
    stack: ["Python", "PyTorch", "LSTM", "GitHub Actions", "Gemini", "JavaScript"],
    system: [
      "A free place to learn investing: discover 49 well-known companies and index funds, read plain-English company pages and news, and practise with a $10,000 pretend-money portfolio. An LSTM makes an up-or-down call for the next week on 11 stocks and the S&P 500, and every call comes with an honest scorecard against simple guesses. Not financial advice.",
    ],
    walkthrough: {
      heading: "Product walkthrough",
      intro: "The site running locally with the data saved in its repository.",
      items: [
        shot(
          "stock-signal",
          "company",
          "Stock Signal company page for Apple with its price and a plain-English explanation of what the business does, how it makes money and who pays for it.",
          "A company page: what the business does, what it sells, how it makes money and who pays for it, written in plain English from the public company profile, then key numbers.",
        ),
        shot(
          "stock-signal",
          "predictions",
          "Stock Signal predictions view with each stock's chance of closing higher next week and its test hit rate.",
          "Predictions: each stock's chance of closing higher in 5 trading days, next to how often the method was right on test data.",
        ),
        shot(
          "stock-signal",
          "practice",
          "Stock Signal practice portfolio with $10,000 of pretend money compared with the S&P 500.",
          "Practice: a $10,000 pretend-money portfolio at real closing prices, compared with simply buying the S&P 500.",
        ),
      ],
    },
    architecture: {
      caption:
        "A GitHub Action runs every weekday after the close, retrains, saves JSON and redeploys. The page is plain HTML, CSS and JavaScript reading that JSON.",
      steps: [
        "Daily prices (Yahoo, Stooq fallback)",
        "60-day features",
        "LSTM, 3 averaged copies",
        "Scorecard on 2 unseen years",
        "JSON for the site",
      ],
      diagram: {
        light: "/images/apps/stock-signal/architecture-light.svg",
        dark: "/images/apps/stock-signal/architecture-dark.svg",
        width: 815,
        height: 818,
        alt: "Stock Signal architecture: a GitHub Action runs update.py every weekday after the close. It downloads prices, company profiles and news from Yahoo Finance or Stooq, falling back to saved copies, then the LSTM pipeline retrains a PyTorch ensemble and writes the site's JSON files; plain-English company cards use Google Gemini when a key is set. GitHub Pages serves those files to the web page, which keeps the practice portfolio in localStorage.",
        interactive: "/architecture/stock-signal.html",
      },
    },
    decisions: [
      {
        title: "Predict direction, not price",
        body: "A price line that hugs reality is easy without skill, because \"tomorrow = today\" hugs it too. The app predicts whether the price is higher in a week, and shows the tutorial's price test to prove the point.",
      },
      {
        title: "No test leakage",
        body: "Data is split by date into train, validation and test, with a 5-day gap so week-long labels can't leak. Validation picks the stopping point; the last two years are only scored.",
      },
      {
        title: "Always compared with simple guesses",
        body: "The LSTM is scored next to \"always up\", momentum and the tutorial's averages, with the 95% margin of error and a plain-English verdict.",
      },
    ],
    limits: [
      "For learning only. Not financial advice. Past hit rates do not promise future ones.",
      "The AI writes explanations only, never buy or sell opinions or price targets.",
    ],
  },

  "lifemap-ai": {
    glance: [
      { label: "Event", value: "codeLinc 11" },
      { label: "Role", value: "Backend developer" },
    ],
    stack: ["Python", "JavaScript", "Gemini", "Vercel"],
    system: [
      "LifeMap AI was built by a team at codeLinc 11 (Lincoln Financial, Greensboro NC, October 3 to 4, 2026). It teaches life-insurance basics with AI-generated lessons, collects planning details through a conversational intake that the user confirms, and runs the team's reference calculator and a life-event simulator. I was the team's backend developer: I connected the backend to the frontend and integrated the AI. This copy uses Google's Gemini API.",
    ],
    walkthrough: {
      heading: "Product walkthrough",
      intro: "Screens in the Trail Map look that my deployed copy uses.",
      items: [
        {
          src: "/images/apps/lifemap-ai/screens.webp",
          alt: "Six LifeMap AI screens: the landing page, the welcome screen with Learn the Basics and Build My Plan, the lesson list, the Review Your Information form, the life-event simulator start screen and the landing page's call to action.",
          caption: "Landing page, welcome screen, AI lessons, the review form where every detail can be edited, and the life-event simulator.",
          width: 2400,
          height: 1025,
        },
      ],
    },
    architecture: {
      caption: "AI never invents the numbers: the calculator owns every financial result, and the AI explains it.",
      steps: [
        "Conversational intake",
        "User confirms each fact",
        "Team reference calculator",
        "Life-event simulator",
        "AI lessons and answers",
      ],
      diagram: {
        light: "/images/apps/lifemap-ai/architecture-light.svg",
        dark: "/images/apps/lifemap-ai/architecture-dark.svg",
        width: 942,
        height: 796,
        alt: "Architecture diagram of LifeMap AI: the visitor uses the web app hosted on Vercel, which posts to one Python API handler with size and rate limits; it routes chat and intake to the AI layer (Google Gemini, with Ollama as a fallback), lessons to learning.py, and calculations to the team reference calculator.",
        interactive: "/architecture/lifemap-ai.html",
      },
    },
    decisions: [
      {
        title: "Facts are proposed, then confirmed",
        body: "The intake extracts stated facts, including corrections, and proposes them for explicit confirmation before they are saved.",
      },
      {
        title: "The calculator owns the numbers",
        body: "No insurance-needs formula is implemented in the frontend or AI layer. AI explanations use the calculator's exact results, and lesson claims with numbers are rejected in favour of prepared content.",
      },
      {
        title: "Guarded API",
        body: "The server limits message length, conversation size and request size, keeps provider errors and visitor addresses out of logs, and limits requests per client.",
      },
    ],
    limits: [
      "A team hackathon project. My repository is a copy of the team's project with the full commit history kept, so every teammate's work stays credited.",
      "No account or saved data: planning details stay in the tab and reset on reload.",
    ],
  },
  "ship-log": {
    stack: ["JavaScript", "Node.js", "GitHub REST API", "GitHub Actions", "GitHub Pages", "Playwright"],
    system: [
      "Ship Log helps write a build-in-public post and then checks its numbers. It reads a repo once through the GitHub REST API and keeps those raw facts apart from everything that interprets them, so each later step is plain code that can be tested offline.",
      "From the facts it picks an angle for the post with keyword rules, writes a fact sheet for whoever drafts it, a person or an AI assistant, and draws the share cards. When the draft is finished, the checker reads it against the same facts.",
    ],
    walkthrough: {
      heading: "Product walkthrough",
      intro: "The live demo page and card renders for my own gesture-kiosk repo, made by the tool itself.",
      items: [
        shot(
          "ship-log",
          "demo",
          "Ship Log demo page after reading the gesture-kiosk repo: repo, since and time zone fields, the Shipped angle, and number boxes for 7 commits, 5 active days, 4,669 lines added, 48 lines removed and 38 files touched.",
          "Read a repo: any public repo and, optionally, a start date and a time zone. The numbers come straight from the commits.",
          { width: 2200, height: 1520 },
        ),
        shot(
          "ship-log",
          "card-picker",
          "Ship Log card picker showing previews of the terminal, tape sleeve, trading card, arcade, boarding pass and receipt formats, each with a Download PNG button.",
          "Pick a card: every format is built from the same checked numbers, and each can be downloaded as a PNG made in the browser.",
          { width: 1896, height: 1440 },
        ),
        shot(
          "ship-log",
          "terminal",
          "Ship Log terminal card for gesture-kiosk, styled like a command line window, with a stats table, a commits-per-day chart and the developer type The Steady Builder.",
          "Terminal format: the same look as the terminal on my portfolio home page.",
          { width: 1080, height: 1350 },
        ),
        shot(
          "ship-log",
          "boarding-pass",
          "Ship Log boarding pass card for gesture-kiosk, flying from November to December, with commits, active days, lines added and the busiest day.",
          "Boarding pass format: first commit month to last, with the busiest day as the gate.",
          { width: 1080, height: 1350 },
        ),
        shot(
          "ship-log",
          "receipt",
          "Ship Log receipt card for gesture-kiosk listing commits, active days, lines added and removed and files touched, with a total of 4,717 lines changed.",
          "Receipt format: itemised numbers and a total of lines changed.",
          { width: 1080, height: 1350 },
        ),
      ],
    },
    architecture: {
      caption: "Plain code from the GitHub API to the checker and the cards, so every step can be tested offline.",
      steps: [
        "Public repo",
        "GitHub REST API",
        "Facts (commits, files, pull requests, releases)",
        "Summary and angle rules",
        "Fact sheet and writing rules",
        "Draft written anywhere",
        "Checker: every number and date must be in the facts",
        "Cards and PNG downloads",
      ],
      diagram: {
        light: "/images/apps/ship-log/architecture-light.svg",
        dark: "/images/apps/ship-log/architecture-dark.svg",
        width: 1039,
        height: 794,
        alt: "Architecture diagram of Ship Log: the GitHub REST API gives commits, pull requests and releases to facts.js; the summary and angle rules turn them into numbers and an angle, which feed the fact sheet, the checker and the cards; a draft written anywhere from the fact sheet goes to the checker for PASS or FAIL; the demo page and the command line run the same code, and GitHub Pages serves the page.",
        interactive: "/architecture/ship-log.html",
      },
    },
    decisions: [
      {
        title: "Check the draft, do not trust the writer",
        body: "Whoever writes the post, a person or an AI assistant, the checker is plain code. It fails any number or date that is not in the facts, and it fails spelled-out numbers such as \"seven\" on purpose so they cannot slip past.",
      },
      {
        title: "Cards only show numbers from the commits",
        body: "A test runs the text of every card through the same checker, so a card can never show a number that is not in the data. The developer type comes from stated rules and the card shows the numbers behind it.",
      },
      {
        title: "One code base for the command line and the page",
        body: "The page reuses the same modules as the command line. A test fails if one of them starts to rely on something a browser does not have, so the demo cannot drift from the real code.",
      },
    ],
    evidence: {
      heading: "Testing",
      body: [
        "The facts, angle rules, checker and cards are tested offline with fixed example commits. A GitHub Actions workflow runs the tests and a live check on every push, and a second workflow publishes the demo page.",
        "I tested the demo page in headless Chromium, including the PNG downloads. Every card was compared with its command-line render.",
      ],
    },
    limits: [
      "Only public repos, and only commit data: there are no language or activity statistics across all of a person's repos.",
      "The demo reads at most the newest 30 commits and uses GitHub's anonymous limit of 60 requests an hour per visitor.",
      "The checker only catches numbers and dates. A wrong claim that has no number in it is not caught.",
      "PNG downloads were tested in Chromium only.",
    ],
  },
  potluck: {
    stack: ["JavaScript", "Node.js", "Model Context Protocol (MCP)", "WebRTC", "Upstash Redis", "Vercel", "Vercel Blob"],
    system: [
      "Potluck is a website and an MCP server in one. MCP is the open standard that lets an AI tool use outside tools. Each person adds the room to their own AI tool with a private key, and that AI gets seven tools: see the project, read, write and edit files, add and update tasks, and post a message. The AI keeps running in its own app, on that person's plan. Potluck never calls a model.",
      "People do the same things from the browser. Both ways in go through one set of room rules, so a person and an AI are held to the same checks. A room holds up to six people and is deleted after 30 days without a visit.",
    ],
    walkthrough: {
      heading: "Product walkthrough",
      intro:
        "Potluck running locally from its public repository, with an example team and project. In these pictures, scripted test clients stand in for the three AI tools.",
      items: [
        shot(
          "potluck",
          "front",
          "Potluck front page: a painted night campsite with the headline Build it together, everyone brings their own AI, a form to open a room, and a fox, a frog and an owl around a campfire.",
          "Open a room: a name and what you are building are enough. The link you send lets the next person join.",
        ),
        shot(
          "potluck",
          "room",
          "A Potluck room called Campus bake sale during a call: tasks on the left, the live bake sale page in the middle, messages on the right, and Ada, Bo and Cy around the campfire with Claude, Cursor and Codex.",
          "The room: tasks and files on the left, the live page in the middle, and messages on the right. Every change says who made it, and with which AI.",
        ),
        shot(
          "potluck",
          "credits",
          "Team credits window showing Ada at 34 percent, Bo at 33 percent and Cy at 33 percent, with work done by hand and with an AI counted separately.",
          "Team credits: finished tasks and file changes for each person, with their AI's work shown separately. Each person can write their own part.",
        ),
        shot(
          "potluck",
          "reward-card",
          "Reward card for Bo: an owl in a blanket by the fire, named The Clockmaker, with the reason Made it work, with 1 change to the code.",
          "Reward cards: each person gets a camp name worked out from what they did, with the reason on the card.",
        ),
      ],
    },
    architecture: {
      caption: "People and AIs come in through different doors, then follow the same room rules.",
      steps: [
        "Browser or AI tool",
        "Room API or MCP server",
        "Shared room rules",
        "Redis (rooms) and Blob (pictures and sounds)",
        "Live updates to every open room",
        "Public page or GitHub",
      ],
      diagram: {
        light: "/images/apps/potluck/architecture-light.svg",
        dark: "/images/apps/potluck/architecture-dark.svg",
        width: 1178,
        height: 668,
        alt: "Architecture diagram of Potluck: each person's AI calls the MCP server and the room page calls the room API; both go through the same room rules, which save versioned rooms to Upstash Redis and media to Vercel Blob and publish a copy as a public page; Redis changes go through live updates back to the room API; calls go straight to the partner's browser with WebRTC, and the browser sends the project to GitHub directly.",
        interactive: "/architecture/potluck.html",
      },
    },
    decisions: [
      {
        title: "Bring your own AI, without sharing a login",
        body: "Potluck does not sign in to anyone's AI account or run a model itself. It is a server that each person's own tool connects to, so everyone stays on their own plan. The server stores room keys only as hashes, and the owner can switch a key off at any time.",
      },
      {
        title: "Refuse a stale save instead of overwriting",
        body: "Two AIs can edit the same file within seconds of each other. Every file has a version number, and a save based on an old version is refused, so the AI has to read the file again. A task that one person's AI has claimed cannot be claimed by someone else's.",
      },
      {
        title: "One open connection instead of constant checking",
        body: "The first version asked the server for news every 1.5 seconds. Now each open room keeps one connection, and the server listens to Redis once per room and passes changes on. A quiet room makes almost no database requests.",
      },
    ],
    evidence: {
      heading: "Testing",
      body: [
        "20 automated tests cover joining, task claims, refused saves, live updates, uploads, publishing, credits and reward cards. I also ran the live site with two browsers and two scripted AI clients, and built a page in a live room with my own Claude account.",
        "The live page and published pages run in a sandbox, so code written in a room cannot read anyone's room key.",
      ],
    },
    limits: [
      "Calls connect browsers directly and there is no relay server yet, so some strict school or office networks will block them. I have not yet tested a call between two different networks.",
      "Setup steps are included for ChatGPT, Codex and Cursor, but I have only confirmed a real account with Claude. ChatGPT's support for custom tools depends on the plan.",
      "Tested in Chromium. Safari, Firefox and real phones are not tested yet.",
      "The live page runs plain HTML, CSS and JavaScript. Other files can be written and downloaded, but not run.",
      "An AI reads what everyone in the room writes, so a room should only be shared with people you trust.",
    ],
  },
};
