// Everything you will want to edit lives here. Empty strings are hidden on the site.
export const me = {
  fullName: "Mouaad Benmalti",
  // Other ways people write it, so a search for any of them can find this site.
  arabicName: "معاد بن مالطي",
  otherNames: ["معاد بن مالطي", "Benmalti Mouaad", "Mouad Benmalti", "Benmalti Mouad", "Mouaad Ben Malti", "Moad Benmalti", "Muaad Benmalti", "Kingmouaad"],
  photo: "/me.jpg",
  role: "Software engineer and web developer, between data engineering and data science",
  intro:
    "I am a university student in Mostaganem, Algeria. I build complete products around data: the database, the model, and the interface people use.",
  status: "Looking for a job in software, data engineering or data science. Also open to freelance projects.",
  about: [
    "I learn data and machine learning by shipping things that use them, then measuring whether they work.",
    "My most relevant project is Cafeteria AI. I trained its intent classifier, tuned the confidence threshold on cross-validated predictions, and stored FAQ embeddings in Postgres for vector search.",
    "I also build the software around the data, in TypeScript and React. That means I can take an idea from a table in a database to something a person can open and use.",
  ],
  experience: [["Now", "Third year of computer science engineering, data science track"]] as [string, string][],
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
  cv: "/Mouaad-Benmalti-CV.pdf", // source: brand/cv.html
  github: "https://github.com/Kingmouaad",
};

export type Shot = { src: string; alt: string; caption?: string; phone?: boolean };

export type Project = {
  slug: string; // its logo is public/logos/<slug>.svg
  home?: boolean; // also listed on the home page; every project is on /projects
  title: string;
  line: string;
  year: string;
  stack: string;
  cover: string; // screenshot, 1600 x 1000; empty: hidden
  alt: string;
  color: string; // the colour this project owns, and the text colour on top of it
  ink: string;
  steps: string[]; // captions of the animated walkthrough; one per step in components/Scene.tsx
  live?: string;
  liveLabel?: string;
  code: string;
  sections: { title: string; text: string[] }[];
  results?: { what: string; before: string; after: string }[];
  shots?: Shot[]; // more screens, in reading order. Wide ones are 1600 x 1000, phone ones 780 x 1688.
};

export const projects: Project[] = [
  {
    slug: "plate",
    home: true,
    title: "PLATE",
    line: "A menswear shop with eight numbered garments, and no ninth.",
    year: "2026",
    stack: "Next.js, React, TypeScript, Prisma, PostgreSQL, Zod",
    cover: "/work/plate.webp",
    alt: "The PLATE home page: eight tall strips in eight cloth colours, each with a number and a garment photographed on paper of the same colour",
    color: "#212d42",
    ink: "#f3e9da",
    steps: [
      "A coat starts as one piece of cloth",
      "It is cut, sewn and given a number",
      "In the shop, five people want the last one",
      "One of them gets it, and the stock stops at zero",
    ],
    live: "https://plate.benmaltimouaad.com",
    code: "https://github.com/Kingmouaad/PLATE",
    shots: [
      { src: "/work/plate-order.webp", alt: "The page after an order. It says Plates 4 and 6 are yours, above the eight strips, where the trousers and the briefcase are open and the others stay closed", caption: "After an order, the strips you bought open and the others stay closed." },
      { src: "/work/plate-phone.webp", phone: true, alt: "The PLATE home page on a phone, with the eight strips lying on top of each other" },
      { src: "/work/plate-checkout.webp", alt: "The PLATE checkout, with a short form on the left and the two garments in the bag as large bands of colour on the right", caption: "Mistakes are shown next to the field they belong to." },
      { src: "/work/plate-product.webp", alt: "The page of the ochre trousers, photographed on ochre paper, with a large number 4, the price and five sizes" },
    ],
    sections: [
      {
        title: "The idea",
        text: [
          "Most shops show as much as they can. This one has eight garments, and when the cloth is finished the number is retired.",
          "The shop itself is black and white. All the colour comes from the photos, where each garment lies on paper of its own colour. I made the photos with AI, and I chose, checked and corrected every one.",
        ],
      },
      {
        title: "What I built",
        text: [
          "A home page, a shop with search, garment pages, a bag that stays the same in every open tab, a checkout and an order page. The bag lives in the browser, but the server ignores its prices and reads its own.",
        ],
      },
      {
        title: "A decision worth explaining",
        text: [
          "My first checkout read the stock, decided, and then wrote the new number. That looks right when you test alone. But two people who order at the same moment can both read that one coat is left, and both get it.",
          "Now the check and the change are one step in the database. A test sends five orders at once for the last garment, and it only passes when exactly one of them succeeds.",
          "It is a demo shop: no payment is taken and nothing is sent.",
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
    alt: "A page of a data structures textbook with a popup explaining the word representation in its sentence, other saved words underlined, and Arabic translations in the margin",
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
    shots: [
      { src: "/work/pdf-library.webp", alt: "The library, with the book to continue at page 16 and a review card that hides one word of a sentence from that book", caption: "The daily review asks for the word inside the sentence where you met it." },
      { src: "/work/pdf-vocabulary.webp", alt: "The reader with the vocabulary panel open, listing four saved words with their Arabic translations beside the page they came from", caption: "Saved words stay in a local database and can be exported to PDF or CSV." },
    ],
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
  },
  {
    slug: "majlis",
    home: true,
    title: "Majlis",
    line: "A quiet social network: newest first, no ranking.",
    year: "2026",
    stack: "Next.js, TypeScript, Prisma, PostgreSQL, Better Auth, GSAP",
    cover: "/work/majlis.webp",
    alt: "The Majlis home feed: recent speakers seated in an arc, a post with a picture of arches at sunrise, trending hashtags and people to follow",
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
    shots: [
      { src: "/work/majlis-discussion.webp", alt: "A post asking how to stay focused in prayer, in the dark theme, with replies nested under the first answer", caption: "Replies are kept to two levels, so a long discussion stays readable. This is the dark theme." },
      { src: "/work/majlis-phone.webp", phone: true, alt: "A post on a phone, with its picture, likes, comments and reposts, the first replies and the reply bar" },
      { src: "/work/majlis-profile.webp", alt: "A calligrapher's profile in Majlis, with a post showing a golden Arabic letter nun on dark green" },
    ],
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
    slug: "prism",
    home: true,
    title: "PRISM",
    line: "An AI chat that splits one question into four minds, then brings them back together.",
    year: "2026",
    stack: "Next.js, TypeScript, Tailwind, GSAP, Prisma, PostgreSQL, Better Auth, OpenRouter",
    cover: "/work/prism.webp",
    alt: "PRISM with one question split into four columns of answers: Skeptic, Builder, Poet and Teacher, each in its own colour",
    color: "#14131c",
    ink: "#f3f0e8",
    steps: [
      "Ask a question once",
      "It splits into four ways of thinking",
      "They answer side by side, and disagree",
      "Converge turns them into one answer",
    ],
    live: "https://prism.benmaltimouaad.com",
    code: "https://github.com/Kingmouaad/Prism",
    shots: [
      { src: "/work/prism-converge.webp", alt: "The converged answer: four coloured lines meet above one card that says where the lenses agree and what to do", caption: "Converge says where they agree, settles where they differ and recommends one thing." },
      { src: "/work/prism-phone.webp", phone: true, alt: "The same question on a phone, with the four lenses to swipe between" },
      { src: "/work/prism-map.webp", alt: "The constellation view: the question as a star with its five answers connected to it", caption: "A conversation is a tree, so you can fork any answer and see the whole map." },
    ],
    sections: [
      {
        title: "The problem",
        text: ["A chatbot gives one confident answer. For a real decision you want to hear the objection, the plan and another angle before you choose."],
      },
      {
        title: "What I built",
        text: [
          "You ask once and four lenses answer at the same time, each with its own instructions. Then one more call reads all four and merges them.",
          "You can also write your own lens, attach a PDF or code file, tell it about yourself, and share one question as a public page. Accounts have a daily limit. Paid plans are shown, but payments are not built.",
        ],
      },
      {
        title: "A decision worth explaining",
        text: [
          "The server takes an answer from your daily quota before it calls the model, in one update that only succeeds while you are under the limit. Four requests arriving together with two answers left let exactly two through, and a failed answer is given back.",
          "Messages are stored as a tree, not a list. That one choice is what makes forking, answering again and the constellation possible.",
        ],
      },
    ],
  },
  {
    slug: "fatoora",
    title: "Fatoora",
    line: "Invoicing for Algerian auto-entrepreneurs, down to the centime.",
    year: "2026",
    stack: "Next.js, TypeScript, Prisma, PostgreSQL, Better Auth, GSAP",
    cover: "/work/fatoora.webp",
    alt: "The Fatoora dashboard, with six months of turnover drawn as stacks of invoices, the days left before the ANAE deadline and the amount waiting for payment",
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
    shots: [
      { src: "/work/fatoora-editor.webp", alt: "The invoice editor: three lines typed on the left, and the finished French facture with its total beside them", caption: "The facture on the right updates while you type." },
      { src: "/work/fatoora-phone.webp", phone: true, alt: "A paid invoice on a phone, with a green stamp reading payée and the total including stamp duty" },
      { src: "/work/fatoora-declaration.webp", alt: "The monthly declaration, with one turnover figure to copy and the four invoices it adds up", caption: "One figure to declare, and the invoices behind it. All names and amounts here are examples." },
    ],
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
    slug: "marfa3",
    home: true,
    title: "Marfa3",
    line: "A library where readers shelve, read and review books.",
    year: "2026",
    stack: "Next.js, TypeScript, Prisma, PostgreSQL, Better Auth",
    cover: "/work/marfa3.webp",
    alt: "The Marfa3 home page: a search field above a row of coloured book covers standing on a wooden quay over waves",
    color: "#8a2d22",
    ink: "#f9e8e0",
    steps: [
      "Create an account",
      "Your session is stored in PostgreSQL",
      "Put your books on the shelf",
    ],
    live: "https://marfa3.benmaltimouaad.com",
    code: "https://github.com/Kingmouaad/Marfa3",
    shots: [
      { src: "/work/marfa3-book.webp", alt: "The page of Frankenstein in Marfa3, with its rating, the reader's own stars, buttons to read, shelve or download it, and a review", caption: "Run on my computer with the project's sample readers and public domain books." },
      { src: "/work/marfa3-phone.webp", phone: true, alt: "The shelf of finished books on a phone, with four covers standing on wooden shelves" },
      { src: "/work/marfa3-year.webp", alt: "A reader's year in books: four finished, an average rating of 4.2, favourite categories and a chart of the ratings given" },
    ],
    sections: [
      {
        title: "Where it is now",
        text: [
          "Readers can shelve a book, read it in the browser, download it and review it. Authors can publish their own. Accounts and sessions are stored in PostgreSQL through an authentication adapter written for Prisma 8.",
          "The online version has twenty classic books, each with a scan of an old edition. Publishing is closed there, because nobody checks the files people upload.",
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
    shots: [
      { src: "/work/cadence-analytics.webp", alt: "Cadence analytics: a conversion funnel, a ring chart of devices, a weekly retention table and sessions by country", caption: "Each row of the retention table is one week of signups, and how many of them came back." },
      { src: "/work/cadence-phone.webp", phone: true, alt: "The Cadence overview on a phone, with the signup tempo, the average week and thirty days of bars" },
      { src: "/work/cadence-revenue.webp", alt: "The revenue screen in the light theme, with recurring revenue, churn, a twelve-month growth chart and revenue by plan" },
    ],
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
    line: "A magazine that anyone can write for, in English or Arabic.",
    year: "2026",
    stack: "Next.js, TypeScript, Prisma, PostgreSQL, Better Auth, Zod, Tailwind CSS",
    cover: "/work/lumina.webp",
    alt: "The Lumina home page: a very large headline about Algerian food above a photo of couscous",
    color: "#ffb700",
    ink: "#11110f",
    steps: [
      "Write a story",
      "Publish it for everyone to read",
      "Readers like it and comment",
      "Nobody else can change what is yours",
    ],
    live: "https://lumina.benmaltimouaad.com",
    code: "https://github.com/Kingmouaad/Lumina",
    shots: [
      { src: "/work/lumina-topics.webp", alt: "The five topics of Lumina in giant white letters on black, with Food chosen and a photo of couscous beside it", caption: "Point at a topic and its photo opens. The page itself is black and white, so the photos bring the colour." },
      { src: "/work/lumina-phone.webp", phone: true, alt: "The Lumina home page on a phone, with a large headline and a photo of couscous" },
      { src: "/work/lumina-night.webp", alt: "A story about night prayer, with its title in large white letters over a mosque at sunset" },
    ],
    sections: [
      {
        title: "The idea",
        text: ["In Latin, lumina means lights, and also windows. I wanted a calm place for stories from Algeria and nearby, where the title and the photo do the work and nothing blinks for attention."],
      },
      {
        title: "What I built",
        text: [
          "A writing page that saves drafts by itself, a preview, photos, five topics, search, likes, comments, writer pages and a dashboard. Arabic stories read from right to left, with their own typeface.",
        ],
      },
      {
        title: "A decision worth explaining",
        text: [
          "In the first version, the browser talked directly to the database. It worked, but every rule had to live in the database, far from the code that needed it. I rebuilt it with a server that checks who is asking before each change, and with photos in private storage that only the server can reach.",
          "I also threw away a design. Each topic had its own bright colour, and the colours fought with the photos. Now there is one colour, and it only ever means light.",
        ],
      },
    ],
  },
  {
    slug: "cafeteria-ai",
    title: "Cafeteria AI",
    line: "A campus assistant that answers from real data, with no LLM.",
    year: "2026",
    stack: "Next.js, FastAPI, scikit-learn, pgvector",
    cover: "/work/cafeteria-chat.webp",
    alt: "A Cafeteria AI chat answering four questions: Thursday's closing time, halal food, takeaway and where the cafeteria is",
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
    shots: [
      { src: "/work/cafeteria-menu.webp", alt: "The chat listing Monday's menu with prices in dinars, explaining the meal credit rule, and declining to say who won the World Cup", caption: "The menu comes from the database. A question outside the cafeteria gets no invented answer." },
      { src: "/work/cafeteria-phone.webp", phone: true, alt: "The chat on a phone, answering about vegan food and Sunday's hours, then declining to write an essay" },
    ],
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
];
