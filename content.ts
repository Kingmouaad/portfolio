// Everything you will want to edit lives here. Empty strings are hidden on the site.
export const me = {
  fullName: "Mouaad Benmalti",
  photo: "", // TODO: put a portrait in /public and write "/me.jpg". Until then a drawn figure is shown.
  role: "Future data engineer and machine learning engineer",
  intro:
    "I am a university student who builds complete products around data: the database, the model, and the interface people use.",
  status: "Looking for a job in data or machine learning. Also open to freelance projects.",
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
    ["Backend", "FastAPI, Node.js, Supabase"],
    ["Interface", "TypeScript, React, Next.js, Tailwind CSS, GSAP"],
    ["Desktop and testing", "Electron, Vitest, GitHub Actions"],
  ],
  otherSkills: "C, Java, HTML, CSS, JavaScript, React Router, pandas, NumPy, Matplotlib",
  email: "kjhfu80@gmail.com",
  linkedin: "https://www.linkedin.com/in/benmalti-mouaad-885ba6322/",
  cv: "", // TODO: put the file in /public and write "/cv.pdf"
  github: "https://github.com/Kingmouaad",
};

export type Project = {
  slug: string;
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
    live: "https://ai-chatbot-inky-three.vercel.app",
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
    // TODO: placeholder. Add a screenshot, a live link and the finished story.
    slug: "marfa3",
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
    live: "https://lumina-zeta-livid.vercel.app",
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
    live: "https://luxe-nu-mocha.vercel.app",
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
