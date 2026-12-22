// Frank's story on /classic, in five chapters. Facts come from data/experience.ts,
// the case studies, and Frank's own account. Plans are written as plans.
export type Chapter = {
  // Short name for the light on the painting.
  light: string;
  title: string;
  paragraphs: string[];
  picture?: { src: string; alt: string; caption: string };
  facts?: { value: string; label: string }[];
};

export const story: Chapter[] = [
  {
    light: "Frank WiFi",
    title: "My first company was a WiFi hotspot",
    paragraphs: [
      "In May 2024 I started Frank WiFi in Gweru, Zimbabwe. The internet comes in by Starlink, and people buy it by voucher. It serves 100 to 200 households in an underserved community, and about 30 people work with me on sales, installation, marketing and repairs.",
      "I run it from the United States. An app called MikroTicket shows me sales, payments and who is connected, and once a month a technician checks the equipment and the signal in person.",
      "It is doing well. It only covers Gweru for now, so we are working toward a second location and better equipment. It was never only about selling WiFi. I want it to bring technology to the community.",
    ],
    facts: [
      { value: "May 2024", label: "the first hotspot, in Gweru" },
      { value: "100 to 200", label: "households online" },
      { value: "About 30", label: "people on the team" },
    ],
  },
  {
    light: "Studying",
    title: "The network asked a question I couldn’t answer",
    paragraphs: [
      "Demand rose and fell, and I could not tell why. I wanted to predict tomorrow instead of guessing, and that is what pulled me toward machine learning. Now I study Computer Information Sciences at Livingstone College, run the network from another continent, and build software: live apps that anyone can try, three hackathon projects, and EtenMall, which gives businesses back home their own online stores.",
    ],
    picture: {
      src: "/images/night/work/codelinc-team.webp",
      alt: "The codeLinc 11 team around a table with their laptops",
      caption: "At codeLinc 11, Greensboro",
    },
  },
  {
    light: "False alarms",
    title: "Then I built something that was wrong",
    paragraphs: [
      "I offered some of my WiFi customers a camera app, Security Watch, to guard their cars and driveways. It raised an alarm every time someone walked past. It could see a person, but not whether that person mattered. An alarm that people ignore protects no one. Since then I have cared less about what a model can detect and more about whether people can trust it.",
    ],
    picture: {
      src: "/images/night/work/security-watch.webp",
      alt: "The Security Watch screen",
      caption: "Security Watch",
    },
  },
  {
    light: "The queue",
    title: "A line of cars at Chick-fil-A",
    paragraphs: [
      "One night I saw a surprising line of cars outside the drive-through, and I went to find out how a queue like that forms. So I built TrafficFlow, which simulates a queue car by car and forecasts the next one. I tested it on weeks it had never seen: 24% less error than assuming this week looks like last week. I also published the part that did not work.",
    ],
    picture: {
      src: "/images/night/work/trafficflow.webp",
      alt: "The TrafficFlow screen",
      caption: "TrafficFlow",
    },
  },
  {
    light: "Next",
    title: "Next, machine learning scientist",
    paragraphs: [
      "I want to go to graduate school and become a machine learning scientist who builds predictions people can trust, then bring that research back to students at Livingstone and other HBCUs. It is the same question my WiFi network asked me. I want to answer it properly.",
    ],
    picture: {
      src: "/images/night/work/steelhacks-hall.webp",
      alt: "A full auditorium at SteelHacks XIII",
      caption: "SteelHacks XIII, Pittsburgh",
    },
  },
];
