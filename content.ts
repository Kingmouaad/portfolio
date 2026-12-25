// Everything you will want to edit lives here. Empty strings are hidden on the site.
export const me = {
  fullName: "Mouaad Benmalti",
  // Other ways people write it, so a search for any of them can find this site.
  arabicName: "معاد بن مالطي",
  otherNames: ["معاد بن مالطي", "Benmalti Mouaad", "Mouad Benmalti", "Benmalti Mouad", "Mouaad Ben Malti", "Moad Benmalti", "Muaad Benmalti", "Kingmouaad"],
  photo: "", // TODO: put a portrait in /public and write "/me.jpg". Until then a drawn figure is shown.
  role: "Software engineer and web developer, between data engineering and data science",
  intro:
    "I am a university student in Mostaganem, Algeria. I build complete products around data: the database, the model, and the interface people use.",
  status: "Looking for a job in software, data engineering or data science. Also open to freelance projects.",
  about: [
    "I learn data and machine learning by shipping things that use them, then measuring whether they work.",
    "My most relevant project is Cafeteria AI. I trained its intent classifier, tuned the confidence threshold on cross-validated predictions, and stored FAQ embeddings in Postgres for vector search.",
    "I also build the software around the data, in TypeScript and React. That means I can take an idea from a table in a database to something a person can open and use.",
  ],
  // TODO: add your university, degree and years, e.g. ["2024 to now", "Computer science, University of ..."]
  experience: [["Now", "University student"]] as [string, string][],
  skills: [
    ["Data", "PostgreSQL, pgvector, SQLite, SQLAlchemy, Prisma"],
    ["Machine learning", "Python, scikit-learn, Text classification, Vector search"],
    ["Backend", "FastAPI, Node.js, Supabase, Better Auth, Zod"],
    ["Interface", "TypeScript, React, Next.js, Zustand, Tailwind CSS, GSAP"],
    ["Desktop and testing", "Electron, Vitest, GitHub Actions"],
  ],
  otherSkills: "C, Java, HTML, CSS, JavaScript, React Router, pandas, NumPy, Matplotlib",
  email: "contact@benmaltimouaad.com",
  linkedin: "https://www.linkedin.com/in/mouaad-benmalti-885ba6322/",
  cv: "", // TODO: put the file in /public and write "/cv.pdf"
  github: "https://github.com/Kingmouaad",
};

export type Project = {
  slug: string; // its logo is public/logos/<slug>.svg
  home?: boolean; // also listed on the home page; every project is on /projects
  title: string;
  line: string;
  year: string;
  stack: string;
  cover: string; // screenshot; empty: hidden
  alt: string;
  color: string; // the colour this project owns, and the text colour on top of it
  ink: string;
  steps: string[]; // captions of the animated walkthrough; one per step in components/Scene.tsx
  live?: string;
  liveLabel?: string;
  code: string;
  sections: { title: string; text: string[] }[];
  results?: { what: string; before: string; after: string }[];
  extra?: { src: string; alt: string };
};

export const projects: Project[] = [
  {
    slug: "cafeteria-ai",
    home: true,
    title: "Cafeteria AI",
    line: "A campus assistant that answers from real data, with no LLM.",
    year: "2026",
    stack: "Next.js, FastAPI, scikit-learn, pgvector",
    cover: "/work/cafeteria-chat.webp",
    alt: "A Cafeteria AI chat answering questions about the menu, halal food and payment",
    color: "#f0b431",
    ink: "#241a04",
    steps: [
      "A student asks a question",
      "Rules look for an obvious match",
      "A classifier decides what kind of question it is",
      "Vector search finds the closest stored answer",
      "The reply is that answer, never an invented one",
    ],
    live: "https://cafeteria.benmaltimouaad.com",
    code: "https://github.com/Kingmouaad/AI-chatbot",
    sections: [
      {
        title: "The problem",
        text: [
          "Students ask the same things: what is for lunch, when does it close, is the food halal. A general chatbot can answer confidently and be wrong.",
        ],
      },
      {
        title: "What I built",
        text: [
          "A chat app where each message goes through three layers. Rules catch the obvious questions, a small classifier routes the rest, and vector search handles open questions from the FAQ. Every reply is a template or a stored answer.",
        ],
      },
      {
        title: "Training and tuning",
        text: [
          "The classifier is TF-IDF with logistic regression, trained on 126 labelled examples across five intents. I chose it because it gives real probabilities, which the confidence check needs.",
          "My first threshold, 0.4, was silently discarding about half of the correct predictions. Cross-validated scores showed why, and 0.3 keeps most of them while still filtering the weakest guesses.",
        ],
      },
      {
        title: "A decision worth explaining",
        text: [
          "A question sharing no words with the FAQ became a zero vector, and its distance came back as NaN. NaN is never greater than a threshold, so the check let it through and returned a random answer as a confident match.",
          "I reversed the check so that anything not provably close enough counts as no match.",
        ],
      },
    ],
  },
  {
    slug: "pdf-vocabulary-reader",
    home: true,
    title: "PDF Vocabulary Reader",
    line: "A desktop reader that turns technical books into vocabulary you keep.",
    year: "2026",
    stack: "Electron, React, TypeScript, pdf.js, SQLite",
    cover: "/work/pdf-reader.webp",
    alt: "The reader with a word popup open over a page, saved words underlined and Arabic translations in the margin",
    color: "#1d4a45",
    ink: "#e6f0ec",
    steps: [
      "You meet a word you don’t know",
      "Select it, and a popup explains it in that sentence",
      "Save it, and it stays underlined in your book",
      "It comes back in your daily review",
    ],
    live: "https://github.com/Kingmouaad/pdf-helper/releases/latest",
    liveLabel: "Download for Windows",
    code: "https://github.com/Kingmouaad/pdf-helper",
    sections: [
      {
        title: "The problem",
        text: [
          "Reading a technical book in a second language means leaving the page for every unknown word, then forgetting it. Dictionaries give a general meaning, not the one the sentence needs.",
        ],
      },
      {
        title: "What I built",
        text: [
          "Select a word and a popup gives its pronunciation, definition, translation and meaning in that exact sentence. Saved words stay underlined in the book and come back in a daily review.",
          "Speech runs locally. AI works with a local model or a cloud provider, and falls back to the next one when a provider fails.",
        ],
      },
      {
        title: "A decision worth explaining",
        text: [
          "The interface is sandboxed and reaches the system only through one small typed bridge. Speech runs in its own process, so generating audio never freezes the page you are reading.",
          "Only pages near the viewport hold a canvas, which keeps a book of several hundred pages usable.",
        ],
      },
    ],
    results: [
      { what: "First start after install, on a PC with Avast", before: "48 s", after: "1 s" },
      { what: "Opening 2,000 saved words", before: "1,518 ms", after: "138 ms" },
      { what: "Five quick zooms in a 673-page book", before: "727 ms", after: "290 ms" },
      { what: "Startup JavaScript bundle", before: "2,401 KB", after: "722 KB" },
    ],
    extra: { src: "/work/pdf-library.webp", alt: "The library screen with recent books and today's review" },
  },
  {
    slug: "majlis",
    home: true,
    title: "Majlis",
    line: "A quiet social network: newest first, no ranking.",
    year: "2026",
    stack: "Next.js, TypeScript, Prisma, PostgreSQL, Better Auth, GSAP",
    cover: "/work/majlis.webp",
    alt: "The Majlis home feed, with posts in the middle, and trending hashtags and people to follow at the side",
    color: "#f0553a",
    ink: "#1f0d08",
    steps: [
      "Write a post, in 500 characters or fewer",
      "It joins the top of the feed",
      "A like shows before the server has answered",
      "If the server says no, the like takes itself back",
    ],
    live: "https://majlis.benmaltimouaad.com",
    code: "https://github.com/Kingmouaad/MAJLIS-Community",
    sections: [
      {
        title: "The idea",
        text: [
          "A majlis is a room where people sit and talk. I wanted a social network that feels like one: the feed is in order of time, and nothing decides for you what is worth reading.",
        ],
      },
      {
        title: "What I built",
        text: [
          "Posts with up to four photos, replies, likes, reposts, follows and mentions, with notifications, hashtags and search. It has a light and a dark theme, and a tab bar on phones.",
          "Photos are made smaller in the browser before they are sent, and kept in private storage that only the app can reach.",
        ],
      },
      {
        title: "A decision worth explaining",
        text: [
          "Skipping 20 posts and taking the next 10 goes wrong in a live feed: someone posts while you read, every row moves down, and you see the last one twice. Majlis remembers the last post you saw and asks for what comes after it.",
          "One like per person is a rule of the database, not a check in the code. The person and the post together are the key, so two requests at the same moment cannot both count.",
        ],
      },
    ],
  },
  {
    slug: "fatoora",
    home: true,
    title: "Fatoora",
    line: "Invoicing for Algerian auto-entrepreneurs, down to the centime.",
    year: "2026",
    stack: "Next.js, TypeScript, Prisma, PostgreSQL, Better Auth, GSAP",
    cover: "/work/fatoora.webp",
    alt: "The Fatoora dashboard, with six months of turnover drawn as stacks of invoices, the days left before the ANAE deadline and recent invoices",
    color: "#13774f",
    ink: "#ecfbf2",
    steps: [
      "Write a line, and the facture fills in beside it",
      "Totals are counted in whole centimes",
      "Issue it, and it gets a number and is locked",
      "The month’s total is ready to declare",
    ],
    live: "https://fatoora.benmaltimouaad.com",
    code: "https://github.com/Kingmouaad/Fatoora",
    sections: [
      {
        title: "The problem",
        text: [
          "An auto-entrepreneur has to number every invoice, follow who has paid, and declare one figure each month. Doing that by hand invites a gap in the numbers or a wrong total.",
        ],
      },
      {
        title: "What I built",
        text: [
          "You add clients and write an invoice while the real French facture updates next to it. You issue it, mark it as paid or cancel it, and the month’s turnover adds itself up.",
          "Payment for the Pro plan is a demo, and the tax rules come from the design I worked from. An accountant should check them before anyone relies on them.",
        ],
      },
      {
        title: "A decision worth explaining",
        text: [
          "Two requests at the same instant could both read “4 invoices this month” and both be allowed a fifth. So each change first locks that user’s row, and one user’s changes run one after the other. A test sends 12 requests at once to prove it.",
          "When an invoice is issued, it keeps its own copy of the seller and client details. If the client moves next year, the old invoice still shows the old address.",
        ],
      },
    ],
  },
  {
    // TODO: placeholder. Add a screenshot, a live link and the finished story.
    slug: "marfa3",
    home: true,
    title: "Marfa3",
    line: "A book library, in progress.",
    year: "2026",
    stack: "Next.js, TypeScript, Prisma, PostgreSQL, Better Auth",
    cover: "",
    alt: "",
    color: "#8a2d22",
    ink: "#f9e8e0",
    steps: [
      "Create an account",
      "Your session is stored in PostgreSQL",
      "Next to build: the shelves",
    ],
    code: "https://github.com/Kingmouaad/Marfa3",
    sections: [
      {
        title: "Where it is now",
        text: [
          "The foundation comes first: sign up, sign in, sessions and a dashboard, stored in PostgreSQL through an authentication adapter written for Prisma 8. The library itself is the next step.",
        ],
      },
    ],
  },
  {
    slug: "cadence",
    title: "Cadence",
    line: "A dashboard that shows who signed up, who pays and who left.",
    year: "2026",
    stack: "Next.js, TypeScript, Prisma, PostgreSQL, Better Auth, GSAP",
    cover: "/work/cadence.webp",
    alt: "The Cadence overview, with daily signups drawn as a rhythm of bars above total users, monthly revenue and active users",
    color: "#bfb0ff",
    ink: "#1a1338",
    steps: [
      "Every visit and payment is one row",
      "Pick a period, and the one before it comes along",
      "Retention shows who came back each week",
      "What you can change depends on your role",
    ],
    live: "https://cadence.benmaltimouaad.com",
    code: "https://github.com/Kingmouaad/Cadence",
    sections: [
      {
        title: "The idea",
        text: [
          "A software company asks the same questions every week: how many people signed up, how much money comes in each month, which pages are popular, and who stopped using the product.",
        ],
      },
      {
        title: "What I built",
        text: [
          "Five screens of analytics, from the conversion funnel to weekly retention, plus workspaces, team roles, CSV export and an API with keys. The charts are SVG I drew myself, with no chart library.",
          "It does not collect events from a real website. A new workspace can load generated sample data, which is labelled as sample data.",
        ],
      },
      {
        title: "A decision worth explaining",
        text: [
          "A price is never overwritten. Each subscription has a start and an end, so the question “what was the monthly revenue on 1 March?” still has a true answer.",
          "“The last 7 days” depends on where you are, so periods are worked out in the workspace’s own timezone. Dashboards often go wrong there, so that part has the most tests.",
        ],
      },
    ],
  },
  {
    slug: "lumina",
    title: "Lumina",
    line: "A publishing site where anyone can write, comment and reply.",
    year: "2026",
    stack: "React, TypeScript, Supabase, Tailwind CSS",
    cover: "/work/lumina.webp",
    alt: "The Lumina home page with a featured story about Algerian food",
    color: "#c5d6a0",
    ink: "#1d290f",
    steps: [
      "Write a story",
      "Publish it for everyone to read",
      "Readers like it and comment",
      "The database only lets you change what is yours",
    ],
    live: "https://lumina.benmaltimouaad.com",
    code: "https://github.com/Kingmouaad/Lumina",
    sections: [
      {
        title: "The idea",
        text: ["A calm place to publish thoughts and stories, with the social parts of a blog but none of the noise."],
      },
      {
        title: "What I built",
        text: [
          "Accounts, a writing page, a personal dashboard, categories, search, comments and likes, with loading skeletons while stories arrive.",
        ],
      },
      {
        title: "A decision worth explaining",
        text: [
          "There is no server of my own: the browser talks directly to Supabase. The public key is visible to everyone, so security lives in the database, where row level policies let people change only their own likes and comments.",
        ],
      },
    ],
  },
  {
    slug: "luxe",
    title: "Luxe",
    line: "A fashion storefront with the restraint of a print campaign.",
    year: "2026",
    stack: "React, TypeScript, React Router, GSAP",
    cover: "/work/luxe.webp",
    alt: "The Luxe home page with a man standing in a clothing store and the words New collection",
    color: "#1b1d21",
    ink: "#efebe4",
    steps: [
      "Browse the shop",
      "Filter by category",
      "Open a product and pick a colour",
      "The bag keeps the total right",
    ],
    live: "https://luxe.benmaltimouaad.com",
    code: "https://github.com/Kingmouaad/SHOPPING-CART",
    sections: [
      {
        title: "The idea",
        text: ["Shopping cart exercises usually look like exercises. I wanted this one to feel like a brand."],
      },
      {
        title: "What I built",
        text: [
          "A home page, a shop with category filters, product pages and a cart, built as a single-page app with React Router and GSAP for motion.",
        ],
      },
    ],
  },
];
