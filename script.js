// ---------- pixel icons (12x12, "#" = filled) ----------
const ICONS = {
  cap: [
    "............",
    ".....##.....",
    "...######...",
    ".##########.",
    "############",
    ".##########.",
    "...######..#",
    "...######..#",
    "...######..#",
    "....####...#",
    "..........##",
    "............",
  ],
  flask: [
    "...######...",
    "....#..#....",
    "....#..#....",
    "....#..#....",
    "...#....#...",
    "..#......#..",
    ".#..#.....#.",
    ".##########.",
    "############",
    "####.#######",
    "############",
    ".##########.",
  ],
  case: [
    "............",
    "....####....",
    "....#..#....",
    "############",
    "#..........#",
    "#..........#",
    "#####..#####",
    "#....##....#",
    "#..........#",
    "#..........#",
    "############",
    "............",
  ],
  term: [
    "############",
    "#.#.#......#",
    "############",
    "#..........#",
    "#.#........#",
    "#..#.......#",
    "#...#......#",
    "#..#.......#",
    "#.#...####.#",
    "#..........#",
    "############",
    "............",
  ],
  board: [
    "############",
    "#..........#",
    "#.###......#",
    "#.....###..#",
    "#.####.....#",
    "#.......#..#",
    "#..........#",
    "############",
    "..#......#..",
    ".#........#.",
    "#..........#",
    "............",
  ],
  drone: [
    "###......###",
    ".#........#.",
    ".##......##.",
    "...######...",
    "...#.##.#...",
    "...######...",
    ".##......##.",
    ".#........#.",
    "###......###",
    "............",
    ".....##.....",
    ".....##.....",
  ],
  trophy: [
    "############",
    "#.########.#",
    "#.########.#",
    ".#.######.#.",
    "..########..",
    "...######...",
    "....####....",
    ".....##.....",
    ".....##.....",
    "....####....",
    "...######...",
    "...######...",
  ],
  ring: [
    "....####....",
    "..##....##..",
    ".#........#.",
    ".#........#.",
    "#..........#",
    "#..........#",
    "#..........#",
    "#..........#",
    ".#........#.",
    ".#........#.",
    "..##....##..",
    "....####....",
  ],
  person: [
    "....####....",
    "...######...",
    "...######...",
    "...######...",
    "....####....",
    "............",
    "..########..",
    ".##########.",
    "############",
    "############",
    "############",
    "............",
  ],
  news: [
    "##########..",
    "#........#..",
    "#.######.###",
    "#........#.#",
    "#.##.###.#.#",
    "#.##.....#.#",
    "#.##.###.#.#",
    "#........#.#",
    "#.######.#.#",
    "#........#.#",
    "###########.",
    "............",
  ],
  chip: [
    "...#.##.#...",
    "...#.##.#...",
    "..########..",
    "###......###",
    "..#.####.#..",
    "###.####.###",
    "###.####.###",
    "..#.####.#..",
    "###......###",
    "..########..",
    "...#.##.#...",
    "...#.##.#...",
  ],
  star: [
    ".....##.....",
    ".....##.....",
    "....####....",
    "....####....",
    "############",
    ".##########.",
    "..########..",
    "...######...",
    "...######...",
    "..###..###..",
    "..##....##..",
    ".##......##.",
  ],
  wave: [
    "............",
    ".....#......",
    ".....#...#..",
    "..#..#...#..",
    "..#.##..##..",
    "#.####.###.#",
    "############",
    "#.####.###.#",
    "..#.##..##..",
    "..#..#...#..",
    ".....#...#..",
    ".....#......",
  ],
  sun: [
    ".....##.....",
    ".#...##...#.",
    "..#......#..",
    "....####....",
    "...######...",
    "##.######.##",
    "##.######.##",
    "...######...",
    "....####....",
    "..#......#..",
    ".#...##...#.",
    ".....##.....",
  ],
  lock: [
    "....####....",
    "...#....#...",
    "..#......#..",
    "..#......#..",
    "..#......#..",
    "############",
    "############",
    "#####..#####",
    "#####..#####",
    "############",
    "############",
    "............",
  ],
  eye: [
    "............",
    "............",
    "....####....",
    "..##....##..",
    ".#...##...#.",
    "#...####...#",
    "#...####...#",
    ".#...##...#.",
    "..##....##..",
    "....####....",
    "............",
    "............",
  ],
  down: [
    "............",
    ".....##.....",
    ".....##.....",
    ".....##.....",
    ".....##.....",
    ".#...##...#.",
    ".##..##..##.",
    "..##.##.##..",
    "...######...",
    "....####....",
    ".....##.....",
    "............",
  ],
  check: [
    "............",
    "..........##",
    ".........##.",
    "........##..",
    ".......##...",
    "##....##....",
    ".##..##.....",
    "..####......",
    "...##.......",
    "............",
    "............",
    "............",
  ],
  copy: [
    "....########",
    "....#......#",
    "....#......#",
    "########...#",
    "#......#...#",
    "#......#...#",
    "#......#####",
    "#......#....",
    "#......#....",
    "#......#....",
    "########....",
    "............",
  ],
  doc: [
    ".#######....",
    ".#.....##...",
    ".#.....#.#..",
    ".#.....####.",
    ".#........#.",
    ".#.######.#.",
    ".#........#.",
    ".#.######.#.",
    ".#........#.",
    ".#.####...#.",
    ".#........#.",
    ".##########.",
  ],
  close: [
    "##........##",
    "###......###",
    ".###....###.",
    "..###..###..",
    "...######...",
    "....####....",
    "....####....",
    "...######...",
    "..###..###..",
    ".###....###.",
    "###......###",
    "##........##",
  ],
  // "h" = hair, "e" = eyes, "s" = skin, "p" = pink dress, "o" = empty
  walkA: [
    "...hhhhhh...",
    ".hhhhhhhhhh.",
    "hhhhhhhhhhhh",
    "hhhsssssshhh",
    "hhsssssssshh",
    "hhsesssseshh",
    "hhpssssssphh",
    "hhsssssssshh",
    "hhhsssssshhh",
    "hhpppppppphh",
    "hpppppppppph",
    "osppppppppso",
    "oohhhoohhhoo",
    "oohhhoohhhoo",
  ],
  walkB: [
    "...hhhhhh...",
    ".hhhhhhhhhh.",
    "hhhhhhhhhhhh",
    "hhhsssssshhh",
    "hhsssssssshh",
    "hhsesssseshh",
    "hhpssssssphh",
    "hhsssssssshh",
    "hhhsssssshhh",
    "hhpppppppphh",
    "hpppppppppph",
    "osppppppppso",
    "ooohhoohhooo",
    "oohhoooohhoo",
  ],
  game: [
    "............",
    "............",
    ".##########.",
    "####.###.###",
    "###...#.#.##",
    "####.###.###",
    "############",
    "###......###",
    "##........##",
    "............",
    "............",
    "............",
  ],
  mail: [
    "............",
    "############",
    "##........##",
    "#.#......#.#",
    "#..#....#..#",
    "#...#..#...#",
    "#....##....#",
    "#..........#",
    "#..........#",
    "#..........#",
    "############",
    "............",
  ],
  linkedin: [
    ".##############.",
    "################",
    "################",
    "###..###########",
    "###..###########",
    "################",
    "###..##.....####",
    "###..##......###",
    "###..##..##..###",
    "###..##..##..###",
    "###..##..##..###",
    "###..##..##..###",
    "###..##..##..###",
    "################",
    "################",
    ".##############.",
  ],
  github: [
    "................",
    "...##......##...",
    "...###....###...",
    "...##########...",
    "..############..",
    "..############..",
    "..############..",
    "..############..",
    "...##########...",
    "....########....",
    ".....######.....",
    ".#...######.....",
    ".#...######.....",
    "..#..######.....",
    "...########.....",
    ".....######.....",
  ],
};

// left/right arrows are the down arrow turned
ICONS.moon = [
  "....##......",
  "..###.......",
  ".##.#.......",
  ".#..#.......",
  "##..#.......",
  "#...##......",
  "#....##.....",
  "##....######",
  ".#........#.",
  ".##......##.",
  "..###..###..",
  "....####....",
];
ICONS.right = ICONS.down.map((_, r) => ICONS.down.map((row) => row[ICONS.down.length - 1 - r]).join(""));
ICONS.left = ICONS.right.map((row) => [...row].reverse().join(""));

// `solid` also paints the gaps enclosed by the outline, so nothing behind shows through
function pixelSvg(rows, cls = "", solid = false) {
  const outside = new Set();
  if (solid) {
    const h = rows.length;
    const w = rows[0].length;
    const stack = [];
    for (let x = 0; x < w; x++) stack.push([x, 0], [x, h - 1]);
    for (let y = 0; y < h; y++) stack.push([0, y], [w - 1, y]);
    while (stack.length) {
      const [x, y] = stack.pop();
      if (x < 0 || y < 0 || x >= w || y >= h || rows[y][x] === "#" || outside.has(`${x},${y}`)) continue;
      outside.add(`${x},${y}`);
      stack.push([x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]);
    }
  }
  let rects = "";
  rows.forEach((row, y) => {
    [...row].forEach((c, x) => {
      if (c === "#") rects += `<rect x="${x}" y="${y}" width="1" height="1"/>`;
      else if ("hesp".includes(c)) rects += `<rect class="ico__${c}" x="${x}" y="${y}" width="1" height="1"/>`;
      else if (c === "o") return;
      else if (solid && !outside.has(`${x},${y}`)) rects += `<rect class="ico__fill" x="${x}" y="${y}" width="1" height="1"/>`;
    });
  });
  return `<svg class="ico ${cls}" viewBox="0 0 ${rows[0].length} ${rows.length}" aria-hidden="true">${rects}</svg>`;
}

// ---------- content ----------
// a key term with a hover / tap description
const term = (label, tip) => `<span class="term" tabindex="0" data-tip="${tip}">${label}</span>`;
const listHtml = (items) => (items ? `<ul class="list">${items.map((b) => `<li>${b}</li>`).join("")}</ul>` : "");

const T = {
  rheed: term("RHEED", "Reflection high-energy electron diffraction: an electron beam glances off a growing crystal, and its diffraction pattern shows the surface structure in real time."),
  mbe: term("MBE", "Molecular beam epitaxy: growing semiconductor crystals one atomic layer at a time in ultra-high vacuum."),
  iiin: term("III-N", "Semiconductors made from group-III elements and nitrogen, like GaN, used in LEDs, lasers and power electronics."),
  v3: term("V/III ratio", "The ratio of group-V (nitrogen) to group-III atoms arriving at the surface during growth."),
  strain: term("strain", "How much the crystal lattice is stretched or squeezed. It changes a film's electronic and optical properties."),
  curtail: term("curtailment", "When the grid operator has to switch off solar or wind output that it cannot use or move, wasting clean energy."),
  suas: term("SUAS", "Student Unmanned Aerial Systems: an international competition for autonomous drones."),
  homography: term("homography", "A 3x3 transform that maps one view of a flat surface onto another, used to align and stitch images."),
  ransac: term("RANSAC", "Random sample consensus: fits a model while ignoring outliers, by repeatedly testing small random subsets of the data."),
};

const SECTIONS = [
  {
    id: "education",
    label: "Education",
    icon: "cap",
    stats: [
      ["3.95", "UMich GPA"],
      ["1/461", "class rank"],
      ["1590", "SAT"],
      ["top 5%", "Branstrom Prize"],
    ],
    entries: [
      {
        title: "University of Michigan, College of Engineering",
        photo: { src: "images/university-of-michigan.jpg", alt: "A brick University of Michigan tower flying a blue Block M flag against a bright sky" },
        degree: "Computer Science + Mathematics",
        place: "Ann Arbor, MI",
        date: "Aug 2025 – May 2029",
        blurb: [
          "Studying <mark>Computer Science + Mathematics</mark> at Michigan",
          "Focused on computer vision, machine learning and semiconductors",
          "Also doing research, leading CV on a drone team and tutoring",
        ],
        facts: [
          "<b>GPA:</b> <mark>3.95 / 4.0</mark>",
          `<b>Awards:</b> ${listHtml(["Dean's List, every semester", "University Honors, every semester", "William J. Branstrom Freshman Prize"])}`,
          `<b>Coursework:</b> ${listHtml([
            "Multivariable and Vector Calculus (MATH 215)",
            "Differential Equations (MATH 216)",
            "Discrete Mathematics (EECS 203)",
            "Linear Algebra (MATH 214)",
            "Data Structures and Algorithms (EECS 281)",
            "Intro to Computer Organization (EECS 370)",
          ])}`,
        ],
      },
      {
        title: "Canton High School",
        photo: { src: "images/canton-high-school-aerial.jpg", alt: "Aerial view of Canton High School's brick buildings, with a flagpole and circle drive out front", wide: true },
        degree: "High School Diploma",
        place: "Canton, MI",
        date: "Sep 2021 – Jun 2025",
        blurb: [
          "Graduated from Canton High School in Canton, Michigan, in 2025",
          "Finished <mark>1st of 461</mark> students in my class",
          "Named <mark>valedictorian</mark> of the Class of 2025",
        ],
        facts: [
          "<b>GPA:</b> 4.41 / 4.0 (weighted)",
          `<b>SAT:</b> <mark>1590 / 1600</mark> ${listHtml(["Reading and Writing: 800", "Math: 790"])}`,
          `<b>Awards:</b> ${listHtml(["Valedictorian (2025)"])}`,
        ],
      },
      {
        title: "Jesus' Sacred Heart School",
        photo: { src: "images/jesus-sacred-heart-school.png", alt: "Jesus' Sacred Heart School's glass-fronted building with red trim, behind a green lawn", wide: true },
        blurb: [
          "The CBSE school in India where I first competed in math",
          "Built <mark>F2 Secure</mark>, which the school still uses today",
          "Started tutoring kids in my neighborhood in math and coding",
        ],
        facts: [
          `<b>Awards:</b> ${listHtml(["2nd highest in class (2022)", "Aryabhata Ganit Challenge (2023)"])}`,
          `<b>Projects:</b> ${listHtml(["F2 Secure", "Neighborhood Education Initiative"])}`,
        ],
      },
    ],
  },
  {
    id: "research",
    label: "Research",
    icon: "flask",
    entries: [
      {
        title: "Autonomous MBE, College of Engineering",
        photos: [
          { src: "images/rheed.jpg", alt: "Green RHEED diffraction pattern on a phosphor screen, with labels 10^-7, 10^-4, 0.1, 0.2 and 0.3" },
          { src: "images/mbe-lab.jpg", alt: "Raiana at a desk in the MBE lab, with the growth chamber behind her" },
        ],
        role: "Undergraduate Research Assistant",
        place: "Ann Arbor, MI",
        date: "Sep 2026 – Present",
        blurb: [
          "The lab is teaching machines to <mark>grow semiconductors on their own</mark>",
          `I use computer vision on ${T.rheed} images to read film strain live`,
          "Co-wrote part of a <mark>forthcoming review paper</mark>",
        ],
        tags: ["Computer Vision", "Regression", "Image Analysis", "Semiconductor Growth"], tagLabel: "Focus",
        details: [
          `<b>Paper:</b> Wrote the ${T.mbe} section of a review on ${T.rheed}-guided ${T.iiin} epitaxy`,
          `<b>Model:</b> Building a CV model with 2 M.S. students that maps ${T.rheed} images to film ${T.strain}`,
          "<b>Features:</b> Extracts streak spacing and intensity oscillations from each image",
          `<b>Analysis:</b> Regresses strain on temperature, ${T.v3} and growth rate to find the best conditions`,
        ],
      },
      {
        title: "LatticeLock, SEMI Foundation Chip the Future Challenge",
        photo: { src: "images/chip-the-future.jpg", alt: "Participants gathered in front of the stage at a SEMI Chip the Future Challenge event", wide: true },
        link: { href: "https://semifoundation.org/chip-the-future-challenge/", label: "semifoundation.org" },
        role: "Team Lead",
        place: "Ann Arbor, MI",
        date: "Fall 2026 – Present",
        blurb: [
          "An international undergraduate semiconductor research competition",
          "I lead team Specular, <mark>1 of 5 U.S. finalists</mark>",
          `Making ${T.rheed} monitoring work in <mark>any growth chamber</mark>`,
        ],
        tags: ["Computer Vision", "Benchmarking", "Calibration", "Simulation"], tagLabel: "Focus",
        details: [
          "<b>Benchmark:</b> Built a cross-chamber RHEED benchmark from 3 labs' public data",
          "<b>Calibration:</b> Maps detector pixels to reciprocal space and self-calibrates the camera",
          "<b>Simulation:</b> Wrote a kinematic diffraction simulator to generate and check patterns",
        ],
      },
    ],
  },
  {
    id: "experience",
    label: "Experience",
    icon: "case",
    entries: [
      {
        title: "Dakdan International, Sports Media Inc.",
        photo: { src: "images/dakdan-award.jpg", alt: "Sports Media certificate of outstanding performance presented to Raiana Ratti, dated 07/31/2026", wide: true },
        role: "SWE AI Intern Lead",
        place: "Remote",
        date: "Jun 2026 – Sep 2026",
        blurb: [
          "Led the team building an <mark>AI phone agent</mark> that books meetings",
          "It holds real-time conversations on live phone calls",
          "Won <mark>Outstanding Performance</mark> in June and July",
        ],
        tags: ["Node.js", "TypeScript", "Twilio", "RingCentral", "OpenAI"],
        details: [
          "<b>Awards:</b> Won <mark>Outstanding Performance</mark> in June and July 2026",
          "<b>Platform:</b> Architected a multi-tenant voice platform in <mark>Node.js</mark> and <mark>TypeScript</mark>",
          "<b>Reliability:</b> Built failover between <mark>Twilio</mark> and <mark>RingCentral</mark>",
          "<b>Voice:</b> Ran live <mark>speech-to-text → LLM → text-to-speech</mark> inside phone calls",
          "<b>Leadership:</b> Led code reviews and system design as team Navigator",
        ],
      },
      {
        title: "FutureHouse",
        photo: { src: "images/futurehouse.png", alt: "FutureHouse's home page: Automating scientific discovery, beside a DNA helix", wide: true },
        role: "SWE Full-Stack Intern",
        place: "Remote",
        date: "Apr 2026 – Sep 2026",
        blurb: [
          "Built <mark>self-running email and text campaigns</mark> for client sites",
          "Added <mark>live click tracking</mark> for every campaign",
          "Worked across the full stack, from APIs to site themes",
        ],
        tags: ["Next.js", "React", "Supabase", "Tailwind", "REST APIs"],
        details: [
          "<b>Automation:</b> Built campaign workflows on the <mark>GoHighLevel</mark> APIs",
          "<b>Analytics:</b> Tracked clicks live with <mark>link rewriting</mark> and redirect endpoints",
          "<b>Config:</b> Saved UI settings with <mark>Next.js</mark> Server Actions",
          "<b>Theming:</b> Refactored theming across all 6 site templates in <mark>React</mark> and <mark>Tailwind</mark>",
        ],
      },
      {
        title: "F2 Secure",
        photo: { src: "images/f2-secure.png", alt: "The F2 Secure logo: a red dot inside a black ring" },
        role: "Founder",
        place: "Ludhiana, Punjab, India",
        date: "Jun 2024 – Aug 2024",
        blurb: [
          "A <mark>self-led</mark> face-recognition system for my rural school in India",
          "Led a team of 3 to identify people in <mark>under 300 ms</mark>",
          "The school <mark>still uses it today</mark>",
        ],
        tags: ["Computer Vision", "MTCNN", "PostgreSQL", "pgvector"],
        details: [
          "<b>Team:</b> Led a team of 3 from idea to rollout",
          "<b>Speed:</b> Recognizes a face in <mark>under 300 ms</mark>",
          "<b>Method:</b> Detects faces with <mark>MTCNN</mark> and matches embeddings in <mark>PostgreSQL</mark> with <mark>pgvector</mark>",
          "<b>Accuracy:</b> Reached about 92% accuracy and cut false accepts by 40%",
        ],
      },
    ],
  },
  {
    id: "projects",
    label: "Projects",
    icon: "term",
    entries: [
      {
        title: "No Badge Actors: Verified Hardware Payments",
        date: "MHacks 2026",
        blurb: [
          "Turned a DEF CON badge into a <mark>crypto wallet</mark> with our own OS",
          "It checks who you're paying before you pay",
          "Won <mark>first prize in the Solana track</mark> and a <mark>$1,000 grant</mark>",
        ],
        tags: ["TypeScript", "Node.js", "Solana"],
        details: [
          "<b>Firmware:</b> Flashed our own OS onto the badge",
          "<b>Identity:</b> Bound Solana Attestation Service identities to each badge's key",
          "<b>Security:</b> Blocked 5 attack types, including spoofed payee requests",
          "<b>Dashboard:</b> Tracked SPL token payments on devnet across 12 API routes",
        ],
      },
      {
        title: "DuckPredict: Clean-Energy Curtailment Forecasting",
        blurb: [
          "California wasted <mark>3.4 million MWh</mark> of clean power in 2024",
          "DuckPredict forecasts that waste <mark>48 hours ahead</mark>",
          "It suggests the best window to charge batteries instead",
        ],
        tags: ["Python", "XGBoost", "FastAPI", "React"],
        details: [
          "<b>Model:</b> Trained XGBoost on weather and load forecasts",
          "<b>Result:</b> Beat a naive baseline with <mark>25% lower MAE</mark>",
          "<b>Insight:</b> Labels each event as transmission-limited or oversupply",
          "<b>App:</b> Serves forecasts through a FastAPI backend and a React dashboard",
        ],
      },
      {
        title: "ClearWave: Classical Audio Denoiser",
        blurb: [
          "Removes clicks, hum and hiss from audio",
          "Uses <mark>pure signal-processing math</mark>, with no AI models",
          "Every step is written from scratch",
        ],
        tags: ["Python", "NumPy", "SciPy"],
        details: [
          "<b>STFT:</b> Wrote the short-time Fourier transform from scratch with numpy.fft",
          "<b>Accuracy:</b> Reconstructs audio with MSE <mark>under 10<sup>-6</sup></mark>",
          "<b>Clicks:</b> Fills in clicks with autoregressive interpolation",
          "<b>Hum:</b> Notches out 50/60 Hz hum with comb filters",
          "<b>Hiss:</b> Cleans broadband noise with adaptive Wiener filtering",
        ],
      },
      {
        title: "QuadSpeech: Four-Class Audio Classifier",
        blurb: [
          "Labels every 30 ms of audio as speech, silence, overlap or noise",
          "Reaches <mark>97.4% accuracy</mark> on real meeting recordings",
          "A building block for captioning and meeting tools",
        ],
        tags: ["Python", "PyTorch", "librosa"],
        details: [
          "<b>Model:</b> Combined a ResNet with a causal LSTM in PyTorch",
          "<b>Data:</b> Trained on the LibriSpeech and AMI meeting corpora",
          "<b>Balance:</b> Raised balanced accuracy from 75.7% to <mark>92.5%</mark>",
          "<b>Training:</b> Used weighted sampling, mixup, label smoothing and SpecAugment",
        ],
      },
      {
        title: "Live Speaker Detection: Real-Time Diarization",
        blurb: [
          "Shows <mark>who is talking</mark> in a meeting, live",
          "Runs <mark>entirely on your computer</mark>, so no audio leaves the room",
          "Updates each speaker's talk time every half second",
        ],
        tags: ["Python", "PyTorch", "SpeechBrain", "Flask"],
        details: [
          "<b>Embeddings:</b> Turns each voice into a 192-dim ECAPA-TDNN embedding",
          "<b>Matching:</b> Matches speakers by cosine similarity at a 0.85 threshold",
          "<b>Stability:</b> Averages 100 embeddings per speaker, <mark>cutting false splits by 60%</mark>",
          "<b>Streaming:</b> Streams results to a Flask page with sub-second latency",
        ],
      },
    ],
  },
  {
    id: "teaching",
    label: "Teaching",
    icon: "board",
    entries: [
      {
        title: "Engineering Center for Academic Success (ECAS)",
        short: "ECAS",
        photo: { src: "images/ecas.jpg", alt: "Students talking through an ME360 circuits problem at a whiteboard during a tutoring session", wide: true },
        role: "Peer Tutor",
        place: "Ann Arbor, MI",
        date: "Sep 2026 – Present",
        blurb: [
          "The College of Engineering's tutoring center",
          "I tutor <mark>5 courses</mark>, from Calc III to EECS 280",
          "<mark>80%</mark> of my students come back for more",
        ],
        tags: ["MATH 215", "MATH 216", "EECS 203", "EECS 280", "ENGR 101"], tagLabel: "Courses",
        details: [
          "<b>Hours:</b> Tutor 6 hours a week",
          "<b>Reach:</b> Worked with 60+ students this semester",
          "<b>Return rate:</b> <mark>80% of students</mark> come back for follow-ups",
        ],
      },
      {
        title: "M-Fly Aero Design, CV Team",
        short: "M-Fly",
        photo: { src: "images/mfly-team.jpg", alt: "The M-Fly team in navy M-Fly polos, posed on stone steps in front of a campus building", wide: true },
        role: "Founder, Weekly CV Concept Sessions",
        link: { href: "https://mfly.engin.umich.edu/", label: "mfly.engin.umich.edu" },
        place: "Ann Arbor, MI",
        date: "Apr 2026 – Present",
        blurb: [
          "M-Fly's CV team writes the software that lets our drone see",
          "I started <mark>weekly CV sessions</mark> for new members",
          "<mark>All 8</mark> new members shipped code in their first semester",
        ],
        tags: ["Homography", "RANSAC", "Feature Matching", "Object Detection"], tagLabel: "Topics",
        details: [
          "<b>Sessions:</b> Ran 12+ sessions, each on one concept",
          "<b>Members:</b> Onboarded 8 new members onto the pipeline",
          "<b>Outcome:</b> <mark>All 8</mark> contributed code in their first semester",
        ],
      },
      {
        title: "Math Learning Center (MLC)",
        short: "MLC",
        photo: { src: "images/math-learning-center.png", alt: "A Math Learning Center study room with tables, chairs and chalkboards", wide: true },
        role: "Tutor, Calculus I and III",
        place: "Ann Arbor, MI",
        date: "Jan 2026 – Apr 2026",
        blurb: [
          "Michigan's drop-in help center for intro math",
          "I tutored Calculus I and III",
          "Helped <mark>150+ students</mark> in one semester",
        ],
        tags: ["Calculus I", "Calculus III"], tagLabel: "Courses",
        details: [
          "<b>Shifts:</b> Worked 4 drop-in shifts a week",
          "<b>Reach:</b> Helped <mark>150+ students</mark> in Winter 2026, with 8+ returning",
          "<b>Topics:</b> Covered 12 core topics",
        ],
      },
      {
        title: "Independent Community Tutor",
        short: "Community Tutor",
        photo: { src: "images/independent-community-tutor.png", alt: "Kids studying with notebooks around a coffee table in a living room" },
        role: "Math and C++, Grades 1–8",
        place: "Ludhiana, Punjab, India",
        date: "Jun 2022 – Jul 2024",
        blurb: [
          "Ran <mark>my own tutoring program</mark> for kids in my neighborhood",
          "Taught math and C++ to grades 1 through 8",
          "<mark>85%</mark> of students raised their math grade a full letter",
        ],
        tags: ["Math", "C++"], tagLabel: "Subjects",
        details: [
          "<b>Students:</b> Taught 30+ students over 2 years",
          "<b>Access:</b> 60% were girls or from lower-income families",
          "<b>Results:</b> <mark>85% raised their math grade</mark> by a full letter",
        ],
      },
    ],
  },
  {
    id: "teams",
    label: "Project teams",
    icon: "person",
    entries: [
      {
        title: "M-Fly Autonomous Drone",
        short: "M-Fly",
        photos: [
          { src: "images/mfly-aerial-mapping.jpg", alt: "Aerial map of a park stitched together from M-Fly drone camera frames" },
          { src: "images/mfly-aerial-mapping-presentation.jpg", alt: "M-Fly members presenting an Aerial Mapping slide on AKAZE, MAGSAC++ and Laplacian blending to a lecture hall" },
        ],
        role: "CV Lead",
        place: "Ann Arbor, MI",
        date: "Aug 2025 – Present",
        link: { href: "https://mfly.engin.umich.edu/", label: "mfly.engin.umich.edu" },
        blurb: [
          "M-Fly is Michigan's aero design team",
          "We build a <mark>self-flying delivery drone</mark> for the <a class=\"text-link\" href=\"https://suas-competition.org/\" target=\"_blank\" rel=\"noopener\">SUAS ↗</a> competition",
          "As <mark>CV lead</mark>, I run the software that lets it see",
        ],
        tags: ["Python", "OpenCV", "Computer Vision"],
        repo: "https://github.com/garethTatum/mfly-auton-cv-mapping-exploration",
        details: [
          "<b>Detection:</b> Built pipelines that find drop-off coordinates",
          "<b>Mapping:</b> Stitched aerial images into panoramic maps",
          "<b>Speed:</b> Parallelized the pipeline to run in real time",
        ],
      },
      {
        title: "CLAWS",
        photo: { src: "images/claws.png", alt: "Six CLAWS team members posing together indoors, two of them in hot dog and banana costumes" },
        role: "NLP Developer",
        place: "Ann Arbor, MI",
        date: "Sep 2026 – Present",
        link: { href: "https://stemgateway.nasa.gov/s/course-offering/a0BSJ000003r3u5/2026-suits-challenge", label: "NASA SUITS Challenge" },
        blurb: [
          "A Michigan team in NASA's <a class=\"text-link\" href=\"https://stemgateway.nasa.gov/s/course-offering/a0BSJ000003r3u5/2026-suits-challenge\" target=\"_blank\" rel=\"noopener\">SUITS Challenge ↗</a>",
          "We design <mark>tech for astronauts</mark> on spacewalks",
          "I'm building their <mark>hands-free voice assistant</mark>",
        ],
        tags: ["NLP", "Machine Learning", "MPNet", "faster-whisper", "Intent Classification", "Speech-to-Text"], tagLabel: "Focus",
        details: [
          "<b>Intent model:</b> Raised intent accuracy from 79.8% to 91.9%",
          "<b>Hard cases:</b> Reached 97.6% on tricky phrasings, up from 55.3%",
          "<b>Voice pipeline:</b> Prototyped the full speech-to-reply loop",
        ],
      },
    ],
  },
  {
    id: "awards",
    label: "Awards",
    icon: "trophy",
    entries: [
      {
        title: "Chip the Future Challenge 2026–27",
        photo: { src: "images/chip-the-future.jpg", alt: "Participants gathered in front of the stage at a SEMI Chip the Future Challenge event", wide: true },
        link: { href: "https://semifoundation.org/chip-the-future-challenge/", label: "semifoundation.org" },
        by: "SEMI Foundation",
        blurb: [
          "An international undergraduate semiconductor research competition",
          "I lead team Specular, <mark>1 of 5 U.S. finalists</mark>",
          `Our project makes ${T.rheed} monitoring work in any chamber`,
        ],
      },
      {
        title: "MHacks 2026, Best Use of Solana",
        photos: [
          { src: "images/mhacks-team.jpg", alt: "Raiana and two teammates hacking at a table of laptops during MHacks" },
          { src: "images/mhacks-demo.jpg", alt: "The No Badge Actors demo: Solana DEF CON badges wired to laptops, one screen reading Know who you're paying" },
        ],
        by: "MHacks 2026",
        blurb: [
          "Michigan's 24-hour hackathon",
          "We turned a DEF CON badge into a crypto wallet",
          "Won <mark>first prize in the Solana track</mark> and a <mark>$1,000 grant</mark>",
        ],
      },
      {
        title: "Dean's List and University Honors",
        photo: { src: "images/deans-list-convocation-audience.jpg", alt: "Students in navy caps and gowns filling the seats of a domed auditorium at Honors Convocation" },
        by: "UMich College of Engineering",
        blurb: [
          "Dean's List requires a <mark>term GPA of 3.5 or higher</mark>",
          "University Honors adds a full graded course load",
          "Earned both <mark>every semester</mark>",
        ],
      },
      {
        title: "William J. Branstrom Freshman Prize",
        photo: { src: "images/honors-convocation.jpg", alt: "Faculty in academic robes on stage beneath a pipe organ during the University of Michigan Honors Convocation", wide: true },
        by: "University of Michigan",
        blurb: [
          "Given to the <mark>top 5%</mark> of the freshman class by GPA",
          "Recognized at the university's <mark>Honors Convocation</mark>",
          "Awarded in my first year at Michigan",
        ],
      },
      {
        title: "Valedictorian",
        by: "Canton High School",
        blurb: [
          "Canton High School, Class of 2025",
          "Ranked <mark>1st of 461</mark> students",
          "Graduated with a 4.41 weighted GPA",
        ],
      },
      {
        title: "Aryabhata Ganit Challenge 2023",
        photo: { src: "images/aryabhata-ganit-challenge.png", alt: "CBSE press release announcing the results of the Aryabhata Ganit Challenge 2023", wide: true },
        by: "CBSE (Merit Certificate)",
        blurb: [
          "A national math reasoning competition run by CBSE",
          "<mark>Top 100</mark> in the Chandigarh region",
          "<mark>Top 1,700 of 550,000</mark> students across India",
        ],
      },
    ],
  },
  {
    id: "skills",
    label: "Skills",
    icon: "ring",
    entries: [
      { title: "Languages", tags: ["Python", "C++", "C", "TypeScript", "JavaScript", "SQL", "MATLAB", "Bash", "HTML/CSS", "GameMaker Language"] },
      { title: "Machine Learning + CV", tags: ["PyTorch", "scikit-learn", "OpenCV", "NumPy", "Pandas", "Hugging Face", "librosa", "SciPy", "RANSAC"] },
      { title: "Backend + APIs", tags: ["Node.js", "Next.js", "React", "FastAPI", "Flask", "REST", "WebSockets", "Twilio", "OpenAI API", "Anthropic API"] },
      { title: "Data + DevOps", tags: ["PostgreSQL", "pgvector", "Supabase", "MongoDB", "SQLite", "Docker", "Git", "GitHub Actions", "Linux", "pytest"] },
    ],
  },
];

// ---------- assembling folders ----------
const shortName = (t) => t.replace(/\s*\(.*?\)/, "").split(/[:,]/)[0].trim();
const sec = (id) => SECTIONS.find((s) => s.id === id).entries;

const ENTRY_ICONS = {
  "Autonomous MBE": "flask",
  LatticeLock: "chip",
  "Dakdan International": "wave",
  FutureHouse: "term",
  "F2 Secure": "eye",
  "No Badge Actors": "lock",
  DuckPredict: "sun",
  ClearWave: "wave",
  QuadSpeech: "term",
  "Live Speaker Detection": "person",
  "Engineering Center for Academic Success": "board",
  "M-Fly Aero Design": "drone",
  "M-Fly Autonomous Drone": "drone",
  CLAWS: "person",
  "Math Learning Center": "board",
  "Independent Community Tutor": "person",
  "University of Michigan": "cap",
  "Canton High School": "cap",
  "Jesus' Sacred Heart School": "cap",
  "Chip the Future Challenge 2026–27": "chip",
  "MHacks 2026": "trophy",
  "Dean's List and University Honors": "star",
  "William J. Branstrom Freshman Prize": "star",
  Valedictorian: "cap",
  "Aryabhata Ganit Challenge 2023": "trophy",
  Languages: "term",
  "Machine Learning + CV": "eye",
  "Backend + APIs": "chip",
  "Data + DevOps": "case",
  "M-Fly Aerial Mapping": "drone",
  Yoink: "down",
  "Canvas File Grabber": "copy",
  Pixelator: "eye",
  "CV Playground": "eye",
  "pixel-github": "github",
  "Pause 'n Play": "wave",
  "Everything PDF": "news",
  "2048": "game",
  "Spaceship Battle": "game",
  "Flappy Ghost": "game",
  "Christmas Chase": "game",
  "Rock Paper Scissors": "game",
  "To-Do List": "check",
  "lil todo list": "check",
};

const OVERVIEW = [
  {
    title: "Hi, I'm Raiana",
    short: "About me",
    photo: { src: "images/raiana.jpg", alt: "Raiana smiling outdoors in a black sweater" },
    info: [["Studying", "CS + Math"], ["School", "University of Michigan"]],
    icon: "person",
    blurb:
      "CS + Math at Michigan. I use computer vision to help grow better semiconductors, build AI and web products, and tutor a lot.",
  },
  {
    title: "By the numbers",
    icon: "trophy",
    stats: [
      ["3.95 / 4.0", "GPA at UMich"],
      ["1st of 461", "High school class rank"],
      ["1590 / 1600", "SAT"],
      ["25", "Projects built"],
      ["240+", "Students tutored"],
    ],
  },
];

// patch notes on the front page: just a list, not a link
const NEWS = [
  { title: "Chip the Future finalist", date: "Fall 2026" },
  { title: "Joined Autonomous MBE", date: "Sep 2026" },
  { title: "Peer tutor at ECAS", date: "Sep 2026" },
];

// ---------- github projects ----------
const GH = "https://github.com/RaianaRatti/";
const P = "images/";
const shot = (file, alt, extra = {}) => ({ src: P + file, alt, ...extra });

// repo links + screenshots for the projects already written up above
const PROJECT_EXTRAS = {
  "No Badge Actors": {
    group: "Featured",
    repo: GH + "no-badge-actors",
    photos: [
      { src: "images/mhacks-team.jpg", alt: "Raiana and two teammates hacking at a table of laptops during MHacks" },
      { src: "images/mhacks-demo.jpg", alt: "The No Badge Actors demo: Solana DEF CON badges wired to laptops, one screen reading Know who you're paying" },
      shot("badge-result_approved_receipt-light.png", "Badge screen showing a payment of 10.00 HACK to a demo merchant marked Approved", { pixel: true }),
      shot("badge-result_blocked_receipt-light.png", "Badge screen showing a blocked payment request", { pixel: true }),
    ],
  },
  DuckPredict: {
    group: "Featured",
    repo: GH + "duck-predict",
    photo: { src: "images/duckpredict.png", alt: "Chart of CAISO demand, solar and net load over five days, with net load dipping into the duck curve each midday", wide: true },
  },
  "Live Speaker Detection": {
    group: "Featured",
    repo: GH + "voice_detection",
    photo: shot("speaker-detection.gif", "Live demo: bars for each speaker grow as they talk", { wide: true }),
  },
  QuadSpeech: {
    group: "Featured",
    repo: GH + "quad-speech",
    photo: shot("quadspeech-confusion.png", "Confusion matrix for the four classes: speech, silence, overlap and non-vocal", { wide: true }),
  },
  ClearWave: {
    group: "Featured",
    repo: GH + "clearwave",
    photo: { src: "images/clearwave.png", alt: "Waveform of speech with sharp clicks, above the ClearWave output with the clicks removed", wide: true },
  },
};

const MORE_PROJECTS = [
  {
    group: "Featured",
    title: "M-Fly Aerial Mapping",
    photo: { src: "images/mfly-aerial-mapping.jpg", alt: "Aerial map of a park stitched together from M-Fly drone camera frames", wide: true },
    blurb: [
      "Turns live drone footage into <mark>one aerial map</mark>",
      "Built for M-Fly's autonomous competition drone",
      "Stays aligned even when many feature matches are wrong",
    ],
    tags: ["Python", "OpenCV", "NumPy"],
    repo: "https://github.com/garethTatum/mfly-auton-cv-mapping-exploration",
    details: [
      "<b>Capture:</b> Reads frames from the drone's camera with OpenCV",
      `<b>Alignment:</b> Aligns frames with ${T.ransac} ${T.homography} estimation`,
      "<b>Stitching:</b> Blends aligned frames into one panorama",
    ],
  },
  {
    group: "More builds",
    title: "Yoink",
    photo: { src: "images/yoink.png", alt: "Terminal showing the output of yoink --help, with its options and download and formats commands", wide: true },
    blurb: [
      "A command-line tool for <mark>saving YouTube audio and video</mark>",
      "One command picks a quality preset and downloads",
      "No websites, no ads",
    ],
    tags: ["Python", "Typer", "yt-dlp", "ffmpeg"],
    repo: GH + "youtube-downloader-yoink",
    details: [
      "<b>CLI:</b> Built the commands with Typer",
      "<b>Download:</b> Fetches media with yt-dlp and converts it with ffmpeg",
      "<b>Presets:</b> Offers best video, 1080p, 720p, best audio and mp3",
      "<b>Install:</b> Installs as a global command with pipx",
    ],
  },
  {
    group: "More builds",
    title: "Canvas File Grabber",
    photo: { src: "images/canvas-file-grabber.jpg", alt: "Canvas File Grabber listing courses, with one opened to show its homework folders and PDFs", wide: true },
    blurb: [
      "Downloads <mark>just the course files you want</mark> from Canvas",
      "Covers every class you've ever taken",
      "Works with school SSO and <mark>never sees your password</mark>",
    ],
    tags: ["Python", "JavaScript", "HTML/CSS"],
    repo: GH + "canvas-file-grabber",
    details: [
      "<b>Login:</b> Signs in through a real browser, so SSO and one-time codes work",
      "<b>Browse:</b> Lists every course, current and past, in a folder browser",
      "<b>Release:</b> Ships ready-to-run apps for Windows, macOS and Linux",
    ],
  },
  {
    group: "More builds",
    title: "Pixelator",
    blurb: [
      "Turns a photo of a room into <mark>video-game pixel art</mark>",
      "Four looks: arcade, simple, dithered and Game Boy",
      "No AI models or network calls",
    ],
    tags: ["Python", "HTML"],
    repo: GH + "pixelator",
    photos: [
      shot("pixelator-readme_bedroom2.jpg", "Original photo of a bedroom"),
      shot("pixelator-readme_gameboy.png", "The same bedroom as Game Boy-style pixel art", { pixel: true }),
      shot("pixelator-readme_basement.jpg", "Original photo of a basement"),
      shot("pixelator-readme_arcade.png", "The same basement as arcade-style pixel art", { pixel: true }),
    ],
    details: [
      "<b>Local:</b> Processes images in Python, with no APIs or ML models",
      "<b>Control:</b> Lets you choose the pixel dimensions",
      "<b>Styles:</b> Applies one of four pixel-art styles",
    ],
  },
  {
    group: "More builds",
    title: "ASCII Art Generator",
    blurb: [
      "Converts any image into <mark>ASCII art</mark> in the browser",
      "Choose the characters, width and color",
      "Download as text or an image",
    ],
    tags: ["JavaScript", "HTML/CSS", "Python"],
    link: { href: "https://ascii-art-generator-tiah.vercel.app", label: "ascii-art-generator.vercel.app" },
    repo: GH + "ascii-art-generator",
    photo: shot("ascii.jpg", "A photo converted into ASCII art in the generator", { wide: true }),
    details: [
      "<b>Characters:</b> Uses your own character set or one of four presets",
      "<b>Size:</b> Renders 40 to 300 characters wide",
      "<b>Color:</b> Tints each character with its pixel's color",
      "<b>Export:</b> Saves as .txt or .png",
    ],
  },
  {
    group: "More builds",
    title: "CV Playground",
    blurb: [
      "Small desktop apps for <mark>classic computer vision</mark>",
      "Match features, segment images or sketch your webcam",
      "Built for learning by tweaking things live",
    ],
    tags: ["Python", "OpenCV", "NumPy", "Tkinter"],
    repo: GH + "cv-playground",
    photos: [
      shot("cvp-feature-matching.jpg", "ORB feature matching drawing lines between matching points in two images"),
      shot("cvp-segmentation.jpg", "Watershed segmentation splitting an image into regions"),
    ],
    details: [
      "<b>Matching:</b> Matches ORB features between two images",
      "<b>Segmentation:</b> Segments images with the watershed algorithm",
      "<b>Filters:</b> Runs grayscale, sketch and live webcam filters",
      "<b>UI:</b> Wraps each tool in a Tkinter window",
    ],
  },
  {
    group: "More builds",
    title: "pixel-github",
    blurb: [
      "A browser extension that makes GitHub <mark>look like a video game</mark>",
      "Arcade fonts, chunky shadows and a pink contribution graph",
      "Pick a preset or edit every color",
    ],
    tags: ["JavaScript", "CSS", "HTML"],
    repo: GH + "pixel-github",
    photos: [
      shot("pixel-github-home.jpg", "GitHub's home page in the pixel Handheld theme"),
      shot("pixel-github-repo.jpg", "A GitHub repository page in the pixel Bubblegum theme"),
    ],
    details: [
      "<b>Styling:</b> Restyles GitHub's pages with injected CSS",
      "<b>Themes:</b> Ships presets with every color editable",
      "<b>Browsers:</b> Works in Chrome, Edge, Brave, Arc and Firefox",
    ],
  },
  {
    group: "More builds",
    title: "Pause 'n Play",
    photo: { src: "images/pause-n-play.png", alt: "The Pause \'n Play popup with four tabs, a lecture set as primary and a lofi stream as secondary", wide: true },
    blurb: [
      "A browser extension that <mark>links two tabs</mark>",
      "Pause a lecture and your music picks right back up",
      "Works with YouTube and Spotify Web",
    ],
    tags: ["JavaScript", "HTML/CSS"],
    repo: GH + "pause-n-play",
    details: [
      "<b>Detection:</b> Watches the primary tab's audio and resumes the secondary tab",
      "<b>Smooth:</b> Waits 400 ms so seeking and buffering don't cause flicker",
      "<b>Private:</b> Runs entirely on your machine",
    ],
  },
  {
    group: "More builds",
    title: "Symbol Writer",
    photo: { src: "images/symbol-writer.png", alt: "The Symbol Writer popup listing Greek letter shortcuts like /alpha and /beta" },
    blurb: [
      "Type shortcuts like /alpha and get <mark>real symbols</mark>",
      "Works in any text box on the web",
      "Uses the same names as Google Docs equations",
    ],
    tags: ["JavaScript", "HTML/CSS"],
    repo: GH + "symbol-writer",
    details: [
      "<b>Shortcuts:</b> Uses the Docs equation names, so /pi becomes π",
      "<b>Accents:</b> Places /vec, /bar and /hat on the characters around them",
      "<b>Safe:</b> Skips URLs and plain slashes",
    ],
  },
  {
    group: "More builds",
    title: "Everything PDF",
    blurb: [
      "Merge, split, edit, sign and convert PDFs <mark>in your browser</mark>",
      "Your files <mark>never leave your computer</mark>",
      "Works offline and handles many files at once",
    ],
    tags: ["TypeScript", "JavaScript"],
    link: { href: "https://everything-pdf-aqh.pages.dev", label: "everything-pdf.pages.dev" },
    repo: GH + "everything-pdf",
    photos: [
      shot("everything-pdf-home.jpg", "Everything PDF's home page listing its tools"),
      shot("everything-pdf-merge.jpg", "Everything PDF's merge tool"),
    ],
    details: [
      "<b>Private:</b> Processes every file in the browser, never on a server",
      "<b>Offline:</b> Keeps working without a connection after the first load",
      "<b>Batch:</b> Runs saved recipes across many files",
    ],
  },
  {
    group: "Small projects",
    title: "synx",
    photo: { src: "images/synx.png", alt: "Terminal showing synx explaining each token on line 45 of a Python file", wide: true },
    blurb: [
      "Explains <mark>every token</mark> on a line of code",
      "Covers keywords and the packages you have installed",
      "No AI, <mark>fully offline</mark>",
    ],
    tags: ["Python"],
    repo: GH + "synx",
    details: [
      "<b>Input:</b> Takes a file and line, a range of lines or stdin",
      "<b>Keywords:</b> Explains keywords from a bundled knowledge base",
      "<b>Calls:</b> Inspects your installed packages to explain function calls",
    ],
  },
  {
    group: "Small projects",
    title: "Christmas Chase",
    photo: { src: "images/christmas-chase.mp4", video: true, poster: "images/christmas-chase-poster.jpg", alt: "Gameplay: a girl in a red hood runs through a snowy pink forest dodging snowballs" },
    blurb: [
      "An <mark>endless winter runner</mark> in the browser",
      "Run, jump and dodge snowballs in a pink forest",
      "Parallax scenery gives the forest depth",
    ],
    tags: ["JavaScript", "HTML5 Canvas"],
    link: { href: "https://christmas-chase.raianaratti.workers.dev/", label: "christmas-chase.workers.dev" },
    repo: GH + "christmas-chase",
    details: [
      "<b>Animation:</b> Animates sprite-sheet states for walking, running, jumping and more",
      "<b>Depth:</b> Scrolls the background and foreground in parallax",
      "<b>Obstacles:</b> Spawns snowballs at random speeds and heights",
      "<b>Engine:</b> Draws everything on an HTML5 canvas",
    ],
  },
  {
    group: "Small projects",
    title: "F2 Secure (code)",
    photo: { src: "images/f2-secure.png", alt: "The F2 Secure logo: a red dot inside a black ring" },
    short: "F2 Secure",
    blurb: [
      "The <mark>face-recognition pipeline</mark> behind F2 Secure",
      "Finds faces, embeds them and looks up the closest match",
      "Identifies a person in <mark>under 300 ms</mark>",
    ],
    tags: ["Python", "OpenCV", "PostgreSQL", "pgvector"],
    repo: GH + "f2-secure",
    details: [
      "<b>Detection:</b> Finds and crops faces with OpenCV",
      "<b>Embeddings:</b> Turns each face into a vector",
      "<b>Matching:</b> Finds the closest face in PostgreSQL with pgvector",
    ],
  },
  {
    group: "Small projects",
    title: "2048",
    photo: { src: "images/2048-video.mp4", video: true, poster: "images/2048-poster.jpg", alt: "Gameplay: element tiles like helium slide and merge into heavier elements" },
    blurb: [
      "The sliding-tile puzzle with a <mark>periodic-table twist</mark>",
      "Merge elements into heavier ones and climb the table",
      "Tiles glide smoothly into place",
    ],
    tags: ["Python", "Pygame"],
    link: { href: "https://2048.raianaratti.workers.dev/", label: "2048.workers.dev" },
    repo: GH + "2048",
    details: [
      "<b>Moves:</b> Slides and merges tiles in all four directions",
      "<b>Feel:</b> Animates tiles into place instead of snapping",
      "<b>Endings:</b> Shows win and lose screens",
    ],
  },
  {
    group: "Small projects",
    title: "Spaceship Battle",
    blurb: [
      "A <mark>space shooter</mark> set above Earth",
      "Blast the UFO before it drops too close",
      "Every hit sends it somewhere new",
    ],
    tags: ["Python", "Pygame"],
    repo: GH + "spaceship-battle",
    photo: { src: "images/spaceship-battle.mp4", video: true, poster: "images/spaceship-battle-poster.jpg", alt: "Gameplay: the player's spaceship firing at a UFO above Earth", wide: true },
    details: [
      "<b>Controls:</b> Flies in any direction and fires with Space",
      "<b>Hits:</b> Detects hits with circle collisions",
      "<b>Respawn:</b> Moves the UFO to a random spot after each hit",
    ],
  },
  {
    group: "Small projects",
    title: "Flappy Ghost",
    blurb: [
      "Guide a <mark>cute ghost</mark> through pink pipes",
      "Press any key to flap",
      "Restart instantly and beat your best run",
    ],
    tags: ["Python", "Pygame"],
    link: { href: "https://flappy-ghost.raianaratti.workers.dev/", label: "flappy-ghost.workers.dev" },
    repo: GH + "flappy-ghost",
    photo: { src: "images/flappy-ghost.mp4", video: true, poster: "images/flappy-ghost-poster.jpg", alt: "Gameplay: a little ghost flaps between pink pipes in a misty cave", wide: true },
    details: [
      "<b>Physics:</b> Pulls the ghost down every frame and lifts it on any key",
      "<b>Pipes:</b> Cycles two pipe pairs with random gaps",
      "<b>Restart:</b> Resets with Enter or the Restart button",
    ],
  },
  {
    group: "Small projects",
    title: "Rock Paper Scissors",
    photo: { src: "images/rock-paper-scissors.mp4", video: true, poster: "images/rock-paper-scissors.png", alt: "Gameplay: picking rock, paper or scissors against the computer as the score updates" },
    blurb: [
      "Rock, paper, scissors against the computer",
      "Your <mark>score survives reloads</mark>",
      "Play with keys or let Auto Play take over",
    ],
    tags: ["JavaScript", "HTML/CSS"],
    repo: GH + "rock-paper-scissors",
    details: [
      "<b>Shortcuts:</b> Listens for r, p and s keypresses",
      "<b>Auto Play:</b> Picks moves for you on repeat",
      "<b>Score:</b> Saves the score in localStorage",
    ],
  },
  {
    group: "Small projects",
    title: "To-Do List",
    photo: { src: "images/todo-list.mp4", video: true, poster: "images/todo-list.png", alt: "Adding tasks with due dates to the To-Do List and deleting them" },
    blurb: [
      "A simple to-do list with <mark>due dates</mark>",
      "Pick dates from a built-in calendar",
      "Delete tasks as you finish them",
    ],
    tags: ["JavaScript", "HTML/CSS"],
    repo: GH + "todo-list",
    details: [
      "<b>Dates:</b> Uses the browser's built-in date picker",
      "<b>Simple:</b> Runs in the browser with no dependencies",
    ],
  },
  {
    group: "Small projects",
    title: "lil todo list",
    blurb: [
      "A <mark>pixel-art to-do journal</mark> with a bunny guide",
      "Separate books, each with its own cover",
      "Flip pages and drag tasks into order",
    ],
    tags: ["JavaScript", "HTML/CSS"],
    repo: GH + "lil-todo-list",
    photos: [shot("lil-todo-top.jpg", "The bookshelf of colored to-do books"), shot("lil-todo-bottom.jpg", "An open to-do book with tasks")],
    details: [
      "<b>Pages:</b> Turns each list into a page you can flip",
      "<b>Tasks:</b> Supports section titles, subtasks and drag-to-reorder",
      "<b>Saved:</b> Stores everything in your browser",
    ],
  },
  {
    group: "Small projects",
    title: "GPS App",
    photo: { src: "images/gps-app.png", alt: "A* route on North Campus from GGBL to LayLab, highlighted through EECS", wide: true },
    blurb: [
      "Finds routes between <mark>North Campus buildings</mark>",
      "Uses A* search over a map of the campus",
      "Highlights the path between any two buildings",
    ],
    tags: ["Python"],
    repo: GH + "GPS_app",
    details: [
      "<b>Map:</b> Loads building locations from a GeoJSON file",
      "<b>Search:</b> Runs A* over a graph of building connections",
    ],
  },
];

(() => {
  const projects = SECTIONS.find((s) => s.id === "projects");
  projects.entries.forEach((e) => Object.assign(e, PROJECT_EXTRAS[shortName(e.title)] || {}));
  const order = ["No Badge Actors", "DuckPredict", "Live Speaker Detection", "QuadSpeech", "ClearWave"];
  projects.entries.sort((a, b) => order.indexOf(shortName(a.title)) - order.indexOf(shortName(b.title)));
  projects.entries.push(...MORE_PROJECTS);
  // link the code from the related experience entries too
  Object.assign(sec("experience").find((e) => e.title === "F2 Secure"), { repo: GH + "f2-secure" });
})();

// the map is a tree: `parent` is the index of the level one step up the branch
const LEVELS = [
  { id: "education", title: "Education", icon: "cap", entries: sec("education") },
  { id: "honors", title: "Honors", icon: "trophy", entries: sec("awards"), parent: 0 },
  { id: "research", title: "Research", icon: "flask", entries: sec("research"), parent: 1 },
  { id: "teaching", title: "Teaching", icon: "board", entries: sec("teaching"), parent: 1 },
  { id: "experience", title: "Experience", icon: "case", entries: sec("experience"), parent: 0 },
  { id: "projects", title: "Projects", icon: "term", entries: sec("projects"), parent: 4 },
  { id: "skills", title: "Skills", icon: "ring", entries: sec("skills"), parent: 4, flat: true },
  { id: "teams", title: "Project teams", icon: "person", entries: sec("teams"), parent: 4 },
];
LEVELS.forEach((l) => (l.depth = l.parent === undefined ? 0 : LEVELS[l.parent].depth + 1));
LEVELS.forEach((l) => (l.kicker = "World map"));

const SCREENS = {
  overview: { title: "Raiana", kicker: "Player 1", icon: "person", entries: OVERVIEW },
};

const INFO = [
  ["degree", "Degree"],
  ["role", "Role"],
  ["by", "Awarded by"],
  ["place", "Where"],
  ["date", "When"],
];
const linkHtml = (l) => `<a class="text-link" href="${l.href}" target="_blank" rel="noopener">${l.label} ↗</a>`;

const iconFor = (e, l) => e.icon || ENTRY_ICONS[shortName(e.title)] || l.icon;
const tagsHtml = (tags) => (tags ? `<div class="tags">${tags.map((t) => `<span>${t}</span>`).join("")}</div>` : "");
// a description is either one sentence or a list of them
const leadHtml = (b) =>
  !b ? "" : Array.isArray(b) ? `<ul class="list detail__lead">${b.map((t) => `<li>${t}</li>`).join("")}</ul>` : `<p class="detail__lead">${b}</p>`;
// a photo, or a muted looping clip (paused with controls when motion is reduced)
const mediaHtml = (m, cls = "") => {
  const c = [cls, m.pixel ? "is-pixel" : ""].filter(Boolean).join(" ");
  const attr = c ? ` class="${c}"` : "";
  return m.video
    ? `<video${attr} src="${m.src}"${m.poster ? ` poster="${m.poster}"` : ""} aria-label="${m.alt}" muted loop playsinline ${matchMedia("(prefers-reduced-motion: reduce)").matches ? "controls" : "autoplay"}></video>`
    : `<img${attr} src="${m.src}" alt="${m.alt}" />`;
};
const statsHtml = (stats) =>
  `<dl class="statrows">${stats.map(([b, s]) => `<div><dt>${s}</dt><dd>${b}</dd></div>`).join("")}</dl>`;

// ---------- static bits: icons, sprites, patch notes ----------
document.querySelectorAll("[data-icon]").forEach((el) => {
  el.innerHTML = pixelSvg(ICONS[el.dataset.icon]);
});

// ---------- theme toggle (corner + inside the level screen) ----------
const themeBtns = document.querySelectorAll(".theme-toggle");
const syncTheme = () =>
  themeBtns.forEach((b) => b.setAttribute("aria-pressed", document.documentElement.dataset.theme === "dark"));
themeBtns.forEach((b) => {
  b.innerHTML = pixelSvg(ICONS.moon, "", true);
  b.addEventListener("click", () => {
    const t = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = t;
    document.querySelector('meta[name="theme-color"]').content = t === "dark" ? "#161514" : "#fafafa";
    try {
      localStorage.setItem("theme", t);
    } catch {}
    syncTheme();
  });
});
syncTheme();

document.querySelectorAll("[data-sprite]").forEach((el) => {
  el.innerHTML = `<span class="f1">${pixelSvg(ICONS.walkA, "", true)}</span><span class="f2">${pixelSvg(ICONS.walkB, "", true)}</span>`;
});
document.getElementById("notes").innerHTML = NEWS
  .map(
    (n, i) => `<span class="note" style="--i:${i}">
      <span class="note__plus">+</span>
      <span class="note__text">${n.title}</span>
      <span class="note__date">${n.date}</span>
    </span>`
  )
  .join("");

// ---------- world map ----------
const map = document.getElementById("map");
const pathSvg = document.getElementById("map-path");
const player = document.getElementById("player");

map.insertAdjacentHTML(
  "beforeend",
  LEVELS.map(
    (l, i) => `<button type="button" class="node" data-level="${i}" aria-haspopup="dialog" aria-label="Level: ${l.title}">
      <span class="node__tile">${pixelSvg(ICONS[l.icon])}</span>
      <span class="node__label">${l.title}</span>
    </button>`
  ).join("")
);
const nodes = [...map.querySelectorAll(".node")];
let pts = [];
let at = 0; // level the player is standing on (or just left)
let target = 0; // level the player is heading for
let walk = null;

const ROW0 = 120;
const ROW_STEP = 170;
const STAGGER = 120;

function layoutMap() {
  const w = map.clientWidth;
  // leaves spread evenly across the width; each parent sits centered over its children
  const kids = LEVELS.map((_, i) => LEVELS.map((l, j) => (l.parent === i ? j : -1)).filter((j) => j >= 0));
  const leaves = LEVELS.filter((_, i) => !kids[i].length).length;
  // when leaves are too close for their labels, every other one drops lower
  const stagger = w / leaves < 120;
  const pad = stagger ? 40 : 0; // keep edge labels inside the map
  let leaf = 0;
  const xs = [];
  const drop = [];
  const place = (i) => {
    kids[i].forEach(place);
    if (kids[i].length) xs[i] = kids[i].reduce((a, j) => a + xs[j], 0) / kids[i].length;
    else {
      drop[i] = stagger && leaf % 2 ? STAGGER : 0;
      xs[i] = pad + ((leaf++ + 0.5) / leaves) * (w - 2 * pad);
    }
  };
  place(0);
  pts = LEVELS.map((l, i) => ({ x: Math.round(xs[i]), y: ROW0 + l.depth * ROW_STEP + (drop[i] || 0) }));
  map.style.height = `${Math.max(...pts.map((p) => p.y)) + 110}px`;
  nodes.forEach((n, i) => {
    n.style.left = `${pts[i].x}px`;
    n.style.top = `${pts[i].y}px`;
  });
  pathSvg.innerHTML = LEVELS.map((l, i) =>
    l.parent === undefined ? "" : `<polyline points="${edge(l.parent, i).map((p) => `${p.x},${p.y}`).join(" ")}" />`
  ).join("");
  pathSvg.setAttribute("viewBox", `0 0 ${w} ${map.clientHeight}`);
  if (walk) walk.cancel();
  walk = null;
  target = at;
  player.classList.remove("walking");
  placePlayer(pts[at]);
}

// a branch drops down from the parent, steps across, then down to the child
function edge(from, to) {
  const [p, c] = LEVELS[to].parent === from ? [pts[from], pts[to]] : [pts[to], pts[from]];
  const mid = p.y + ROW_STEP / 2;
  const route = p.x === c.x ? [p, c] : [p, { x: p.x, y: mid }, { x: c.x, y: mid }, c];
  return route[0] === pts[from] ? route : route.reverse();
}

// the player stands on top of a level tile
const standAt = (p) => `translate(${p.x - 24}px, ${p.y - 92}px)`;
function placePlayer(p) {
  player.style.transform = standAt(p);
}

// walk one tile at a time, re-reading the target at each tile,
// so the player can turn around mid-route without jumping
function walkTo(i) {
  target = i;
  if (!walk) step();
}

// next tile on the way from `from` to `to`: down the branch if `to` is below, otherwise back up
function nextTile(from, to) {
  let n = to;
  while (n !== undefined && LEVELS[n].parent !== from) n = LEVELS[n].parent;
  return n === undefined ? LEVELS[from].parent : n;
}

function step() {
  if (at === target) {
    player.classList.remove("walking");
    return;
  }
  const next = nextTile(at, target);
  const route = edge(at, next);
  const lens = route.slice(1).map((p, k) => Math.abs(p.x - route[k].x) + Math.abs(p.y - route[k].y));
  const total = lens.reduce((x, y) => x + y, 0);
  const a = route[0];
  const b = route[route.length - 1];
  if (b.x !== a.x) player.classList.toggle("flip", b.x < a.x);
  player.classList.add("walking");
  let done = 0;
  const frames = route.map((p, k) => {
    if (k) done += lens[k - 1];
    return { transform: standAt(p), offset: total ? done / total : k / (route.length - 1) };
  });
  const anim = player.animate(frames, {
    duration: Math.max(180, total * 1.4),
    easing: `steps(${Math.max(4, Math.round(total / 14))})`,
  });
  walk = anim;
  anim.onfinish = () => {
    if (walk !== anim) return;
    walk = null;
    at = next;
    placePlayer(pts[at]);
    step();
  };
}

// follow the cursor anywhere on the map: head for the closest level
function nearestLevel(ev) {
  const r = map.getBoundingClientRect();
  const x = ev.clientX - r.left;
  const y = ev.clientY - r.top;
  let best = 0;
  pts.forEach((p, i) => {
    if (Math.hypot(p.x - x, p.y - y) < Math.hypot(pts[best].x - x, pts[best].y - y)) best = i;
  });
  return best;
}

map.addEventListener("mousemove", (ev) => {
  const i = nearestLevel(ev);
  if (i !== target) walkTo(i);
});
map.addEventListener("focusin", (ev) => {
  const n = ev.target.closest(".node");
  if (n) walkTo(Number(n.dataset.level));
});
map.addEventListener("click", (ev) => {
  const n = ev.target.closest(".node");
  if (!n) return;
  const i = Number(n.dataset.level);
  walkTo(i);
  enterLevel(LEVELS[i], n);
});

new ResizeObserver(layoutMap).observe(map);
layoutMap();

// ---------- loading screen ----------
const loading = document.getElementById("loading");
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
let loadTimer = null;

function enterLevel(level, from) {
  if (reduced) return openLog(level, from);
  document.getElementById("loading-world").textContent = level.kicker;
  document.getElementById("loading-title").textContent = level.title;
  loading.hidden = false;
  const done = () => {
    clearTimeout(loadTimer);
    loading.removeEventListener("click", done);
    loading.hidden = true;
    openLog(level, from);
  };
  loading.addEventListener("click", done);
  loadTimer = setTimeout(done, 900);
}

// ---------- level screen (menu on the left, entry on the right) ----------
const log = document.getElementById("log");
const logMenu = document.getElementById("log-menu");
const logDetail = document.getElementById("log-detail");
let screen = null;
let opener = null;

function openLog(s, from) {
  screen = s;
  opener = from;
  document.getElementById("log-icon").innerHTML = pixelSvg(ICONS[s.icon]);
  document.getElementById("log-kicker").textContent = s.kicker;
  document.getElementById("log-title").textContent = s.title;
  log.classList.toggle("log--flat", !!s.flat);
  if (s.flat) {
    logMenu.innerHTML = "";
    log.showModal();
    showAll(s);
    return;
  }
  logMenu.innerHTML = s.entries
    .map(
      (e, i) => `${e.group && e.group !== s.entries[i - 1]?.group ? `<li class="menu__group">${e.group}</li>` : ""}<li><button type="button" class="item" data-i="${i}">
        <span class="sel">${pixelSvg(ICONS.right)}</span>
        ${pixelSvg(ICONS[iconFor(e, s)], "item__icon")}
        <span class="item__name">${e.short || shortName(e.title)}</span>
      </button></li>`
    )
    .join("");
  log.showModal();
  select(0);
}

let current = 0;
let cardWatcher = null;
let lastFit = 0;

// how many ~230px cards fit side by side on the stage (at most 4)
function fitPerRow() {
  lastFit = narrowMQ.matches ? 1 : Math.max(1, Math.min(4, Math.floor((logDetail.clientWidth - 48 + 32) / (230 + 32))));
  return lastFit;
}
const narrowMQ = matchMedia("(max-width: 640px)");

// "<b>Label:</b> text" becomes a card with a label tab
function leafParts(html) {
  const m = html.match(/^<b>(.*?):<\/b>\s*([\s\S]*)$/);
  return m ? { label: m[1], body: m[2] } : { label: "", body: html };
}

function select(i, focus) {
  current = i;
  const e = screen.entries[i];
  logMenu.querySelectorAll(".item").forEach((b, j) => b.setAttribute("aria-current", j === i ? "true" : "false"));
  const tab = logMenu.querySelectorAll(".item")[i];
  if (focus) tab.focus();
  tab.scrollIntoView({ block: "nearest", inline: "nearest" });

  const info = e.info ? [...e.info] : INFO.filter(([k]) => e[k]).map(([k, label]) => [label, e[k]]);
  if (e.link) info.push(["Website", linkHtml(e.link)]);
  if (e.repo) info.push(["Code", linkHtml({ href: e.repo, label: e.repo.replace("https://github.com/", "github.com/") })]);
  // the stack lives in the info box; skill groups (no blurb) keep their chips
  if (e.blurb && e.tags) info.push([e.tagLabel || "Tech stack", tagsHtml(e.tags)]);

  // each bullet (or stat) hangs off the main card as its own card
  const leaves = [
    ...[...(e.facts || []), ...(e.details || []), ...(e.list || [])].map(leafParts),
  ];
  const n = leaves.length;
  const max = fitPerRow();
  const perRow = n <= max ? n : Math.ceil(n / Math.ceil(n / max));
  const rows = [];
  for (let k = 0; k < n; k += perRow) rows.push(leaves.slice(k, k + perRow));

  hideTip();
  logDetail.innerHTML = `
    <svg class="strings" aria-hidden="true"></svg>
    <section class="hub">
      <h3>${e.title}</h3>
      ${leadHtml(e.blurb)}
      ${e.photo ? mediaHtml(e.photo, `detail__photo${e.photo.wide ? " detail__photo--wide" : ""}`) : ""}
      ${e.photos ? `<div class="detail__photos">${e.photos.map((ph) => mediaHtml(ph)).join("")}</div>` : ""}
      ${e.stats ? statsHtml(e.stats) : ""}
      ${info.length ? `<dl class="info">${info.map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join("")}</dl>` : ""}
      ${e.blurb ? "" : tagsHtml(e.tags)}
    </section>
    ${
      n
        ? `<div class="leaves">${rows
            .map(
              (row, r) => `<div class="leaf-row">${row
                .map((l, k) => {
                  // outer cards sit higher, inner cards hang lower
                  const mid = (row.length - 1) / 2;
                  const drop = Math.round((mid - Math.abs(k - mid)) * 56);
                  const order = r * perRow + k;
                  return `<article class="leaf" style="--drop:${drop}px;--delay:${0.25 + order * 0.08}s">
                    ${l.label ? `<span class="leaf__label">${l.label}</span>` : ""}${l.body}
                  </article>`;
                })
                .join("")}</div>`
            )
            .join("")}</div>`
        : ""
    }`;
  logDetail.scrollTop = 0;
  // redraw whenever a card changes size (fonts, photos, wrapping)
  cardWatcher.disconnect();
  logDetail.querySelectorAll(".hub, .leaf").forEach((el) => cardWatcher.observe(el));
  requestAnimationFrame(drawStrings);
}

// one page with every entry in its own box, no menu
function showAll(s) {
  hideTip();
  cardWatcher.disconnect();
  logDetail.innerHTML = `<div class="boxes">${s.entries
    .map(
      (e, i) => `<section class="box" style="--delay:${i * 0.08}s">
        <h3>${pixelSvg(ICONS[iconFor(e, s)], "box__icon")}${e.title}</h3>
        ${tagsHtml(e.tags)}
      </section>`
    )
    .join("")}</div>`;
  logDetail.scrollTop = 0;
}

// curved strings from the main card down to each bullet card
function drawStrings() {
  const svg = logDetail.querySelector(".strings");
  const hub = logDetail.querySelector(".hub");
  if (!svg || !hub) return;
  svg.setAttribute("width", 0);
  svg.setAttribute("height", 0);
  const base = logDetail.getBoundingClientRect();
  const box = (el) => {
    const r = el.getBoundingClientRect();
    return { x: r.left - base.left + logDetail.scrollLeft, y: r.top - base.top + logDetail.scrollTop, w: r.width, h: r.height };
  };
  const W = logDetail.scrollWidth;
  const H = logDetail.scrollHeight;
  svg.setAttribute("width", W);
  svg.setAttribute("height", H);
  svg.setAttribute("viewBox", `0 0 ${W} ${H}`);

  let parents = [hub];
  let out = "";
  let order = 0;
  logDetail.querySelectorAll(".leaf-row").forEach((row) => {
    const leaves = [...row.children];
    leaves.forEach((leaf, k) => {
      const L = box(leaf);
      const tx = L.x + L.w / 2;
      const ty = L.y;
      // hang from the hub, or from the closest card in the row above
      const parent = parents.reduce((best, p) => {
        const P = box(p);
        const B = box(best);
        return Math.abs(P.x + P.w / 2 - tx) < Math.abs(B.x + B.w / 2 - tx) ? p : best;
      });
      const P = box(parent);
      const ox = parent === hub ? P.x + (P.w * (k + 1)) / (leaves.length + 1) : P.x + P.w / 2;
      const oy = P.y + P.h + 3;
      const pull = Math.max(30, (ty - oy) * 0.6);
      const delay = (0.1 + order++ * 0.08).toFixed(2);
      out += `<path pathLength="1" style="--delay:${delay}s" d="M${ox},${oy} C${ox},${oy + pull} ${tx},${ty - pull} ${tx},${ty - 3}"/>`;
      out += `<rect x="${ox - 4}" y="${oy - 1}" width="8" height="8"/><rect x="${tx - 4}" y="${ty - 9}" width="8" height="8"/>`;
    });
    parents = leaves;
  });
  svg.innerHTML = out;
}

cardWatcher = new ResizeObserver(() => log.open && drawStrings());
new ResizeObserver(() => {
  if (!log.open || screen.flat) return;
  const was = lastFit;
  if (fitPerRow() !== was) select(current);
  else drawStrings();
}).observe(logDetail);
document.fonts.ready.then(() => log.open && drawStrings());
narrowMQ.addEventListener("change", () => log.open && !screen.flat && select(current));

logMenu.addEventListener("click", (ev) => {
  const b = ev.target.closest(".item");
  if (b) select(Number(b.dataset.i));
});
log.addEventListener("keydown", (ev) => {
  const keys = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 };
  if (!(ev.key in keys) || screen.flat || ev.target.closest(".stage")) return;
  ev.preventDefault();
  const items = [...logMenu.querySelectorAll(".item")];
  const cur = items.findIndex((b) => b.getAttribute("aria-current") === "true");
  const next = (cur + keys[ev.key] + items.length) % items.length;
  select(next, true);
});
document.getElementById("log-close").addEventListener("click", () => log.close());
log.addEventListener("click", (ev) => {
  if (ev.target === log) log.close();
});
log.addEventListener("close", () => {
  hideTip();
  if (opener) opener.focus();
});

document.querySelectorAll("[data-open]").forEach((b) => b.addEventListener("click", () => openLog(SCREENS[b.dataset.open], b)));

// ---------- term tooltips ----------
const tip = document.createElement("div");
tip.className = "tip";
tip.setAttribute("role", "tooltip");
tip.hidden = true;
log.appendChild(tip); // inside the dialog so it renders in the top layer

function showTip(el) {
  tip.textContent = el.dataset.tip;
  tip.hidden = false;
  const r = el.getBoundingClientRect();
  const w = tip.offsetWidth;
  const h = tip.offsetHeight;
  const left = Math.min(Math.max(8, r.left + r.width / 2 - w / 2), window.innerWidth - w - 8);
  const top = r.top - h - 14 >= 8 ? r.top - h - 14 : r.bottom + 14;
  tip.style.left = `${left}px`;
  tip.style.top = `${top}px`;
}
function hideTip() {
  tip.hidden = true;
}

logDetail.addEventListener("mouseover", (ev) => {
  const t = ev.target.closest(".term");
  if (t) showTip(t);
});
logDetail.addEventListener("mouseout", (ev) => {
  if (ev.target.closest(".term")) hideTip();
});
logDetail.addEventListener("focusin", (ev) => {
  const t = ev.target.closest(".term");
  if (t) showTip(t);
});
logDetail.addEventListener("focusout", hideTip);
logDetail.addEventListener("scroll", hideTip);

// ---------- copy email ----------
document.querySelectorAll(".copy").forEach((b) =>
  b.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(b.dataset.copy);
      b.dataset.done = "";
      setTimeout(() => delete b.dataset.done, 1600);
    } catch {
      location.href = `mailto:${b.dataset.copy}`;
    }
  })
);

// ---------- hero dialog box: types itself out ----------
const typer = document.getElementById("typer");
const fullText = typer.textContent.trim();
if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
  typer.textContent = "";
  let n = 0;
  const tick = () => {
    typer.textContent = fullText.slice(0, ++n);
    if (n < fullText.length) setTimeout(tick, 28);
  };
  setTimeout(tick, 400);
}

// ---------- document viewer: resume/transcript drawn in-page with PDF.js ----------
const viewer = document.getElementById("viewer");
const viewerPages = document.getElementById("viewer-pages");
const PDFJS = "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/";
let pdfjsReady = null;
let viewerOpener = null;
let viewerJob = 0;

const loadPdfjs = () =>
  (pdfjsReady ??= new Promise((resolve, reject) => {
    const s = document.createElement("script");
    s.src = PDFJS + "pdf.min.js";
    s.onload = () => {
      pdfjsLib.GlobalWorkerOptions.workerSrc = PDFJS + "pdf.worker.min.js";
      resolve(pdfjsLib);
    };
    s.onerror = () => {
      pdfjsReady = null;
      reject(new Error("pdf.js failed to load"));
    };
    document.head.appendChild(s);
  }));

// menu entries; any link with a matching data-doc opens the viewer on that one
const DOCS = [
  ["Resume", "files/raiana-ratti-resume.pdf"],
  ["UMich transcript", "files/raiana-ratti-umich-transcript-redacted.pdf"],
];
const viewerMenu = document.getElementById("viewer-menu");
viewerMenu.innerHTML = DOCS.map(
  ([name], i) => `<li><button type="button" class="item" data-i="${i}">
    <span class="sel">${pixelSvg(ICONS.right)}</span>
    ${pixelSvg(ICONS.doc, "item__icon")}
    <span class="item__name">${name}</span>
  </button></li>`
).join("");
const viewerItems = [...viewerMenu.querySelectorAll(".item")];
let viewerCurrent = 0;

async function showDoc(i, focus) {
  const job = ++viewerJob;
  const [name, href] = DOCS[i];
  viewerCurrent = i;
  viewerItems.forEach((b, j) => b.setAttribute("aria-current", j === i ? "true" : "false"));
  if (focus) viewerItems[i].focus();
  document.getElementById("viewer-download").href = href;
  viewerPages.scrollTop = 0;
  viewerPages.innerHTML = `<p class="viewer__status">Loading...</p>`;
  try {
    const lib = await loadPdfjs();
    const pdf = await lib.getDocument(href).promise;
    if (job !== viewerJob) return;
    viewerPages.innerHTML = "";
    const width = Math.min(viewerPages.clientWidth - 32, 900);
    const dpr = window.devicePixelRatio || 1;
    for (let n = 1; n <= pdf.numPages; n++) {
      const page = await pdf.getPage(n);
      if (job !== viewerJob) return;
      const vp = page.getViewport({ scale: (width / page.getViewport({ scale: 1 }).width) * dpr });
      const canvas = document.createElement("canvas");
      canvas.className = "viewer__page";
      canvas.width = vp.width;
      canvas.height = vp.height;
      canvas.style.aspectRatio = `${vp.width} / ${vp.height}`;
      canvas.setAttribute("role", "img");
      canvas.setAttribute("aria-label", `${name}, page ${n} of ${pdf.numPages}`);
      viewerPages.appendChild(canvas);
      await page.render({ canvasContext: canvas.getContext("2d"), viewport: vp }).promise;
    }
  } catch {
    if (job !== viewerJob) return;
    viewerPages.innerHTML = `<p class="viewer__status">Couldn't show this here. <a class="text-link" href="${href}" target="_blank" rel="noopener">Open the PDF</a> instead.</p>`;
  }
}

function openDoc(link) {
  viewerOpener = link;
  viewer.showModal();
  showDoc(Math.max(0, DOCS.findIndex(([name]) => name === link.dataset.doc)));
}

viewerMenu.addEventListener("click", (ev) => {
  const b = ev.target.closest(".item");
  if (b && Number(b.dataset.i) !== viewerCurrent) showDoc(Number(b.dataset.i));
});
viewer.addEventListener("keydown", (ev) => {
  const keys = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 };
  if (!(ev.key in keys) || ev.target.closest(".viewer__pages")) return;
  ev.preventDefault();
  showDoc((viewerCurrent + keys[ev.key] + DOCS.length) % DOCS.length, true);
});

document.querySelectorAll("[data-doc]").forEach((a) =>
  a.addEventListener("click", (ev) => {
    if (ev.metaKey || ev.ctrlKey || ev.shiftKey || ev.button !== 0) return; // let new-tab clicks through
    ev.preventDefault();
    openDoc(a);
  })
);
document.getElementById("viewer-close").addEventListener("click", () => viewer.close());
viewer.addEventListener("click", (ev) => {
  if (ev.target === viewer) viewer.close();
});
viewer.addEventListener("close", () => {
  viewerJob++;
  viewerPages.innerHTML = "";
  if (viewerOpener) viewerOpener.focus();
});
