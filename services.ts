// The service pages, in English and French. Each one points at projects a visitor can open and try.
export type Text = {
  slug: string;
  name: string; // short, for lists and links
  short: string;
  title: string; // what Google shows; the name of the site owner is added after it
  h1: string;
  description: string;
  intro: string;
  can: [string, string][];
  proof: string;
  faq: [string, string][];
};
export type Service = {
  film: string; // public/film/service-<film>.mp4 and .webp
  color: string; // the background of the film, so the page and the film are one picture
  ink: string;
  projects: string[]; // slugs from content.ts
  en: Text; fr: Text;
};

export const services: Service[] = [
  {
    film: "web",
    color: "#dc5f49",
    ink: "#1f0d08",
    projects: ["plate", "lumina"],
    en: {
      slug: "website-development",
      name: "Websites and online shops",
      short: "Your business online, made for you and not from a template.",
      title: "Freelance Website Developer",
      h1: "A website built for your business",
      description: "Freelance website developer for small businesses, working remotely worldwide. Custom, fast websites and online shops, built without templates.",
      intro: "I design and build websites and online shops from scratch. You work directly with the person who writes the code, wherever you are in the world.",
      can: [
        ["Business websites", "Pages that say what you do, load fast and work on a phone as well as on a large screen."],
        ["Online shops", "Products, sizes, stock, a bag and a checkout. PLATE never sells the same last item twice, even when five people order at once."],
        ["Blogs and magazines", "A writing page, photos, topics and search, so you can publish without a developer. Lumina does this in English and Arabic."],
        ["Found on Google", "Clear titles, a sitemap, structured data and link previews are part of the build, as they are on this site."],
      ],
      proof: "PLATE is a shop and Lumina is a magazine. Both are my own projects, and both are online for you to try.",
      faq: [
        ["Do you use WordPress or a template?", "No. I write sites with Next.js, React and TypeScript, so the design fits your business and there are no plugins to keep updated."],
        ["Can you work with a business outside Algeria?", "Yes. I am in Mostaganem, Algeria, and I work remotely. Email is enough to start."],
        ["How much does a website cost?", "It depends on the number of pages and on what the site must do. Tell me about it by email and I will show you a design first. The price comes after it, before I build anything."],
        ["Can the shop take card payments?", "PLATE is a demo and takes no payment. For a real shop, the payment provider depends on your country, so we choose it together first."],
      ],
    },
    fr: {
      slug: "creation-site-web",
      name: "Sites web et boutiques en ligne",
      short: "Votre activité en ligne, faite pour vous et sans modèle.",
      title: "Création de site web sur mesure",
      h1: "Un site web fait pour votre activité",
      description: "Création de sites web et de boutiques en ligne sur mesure par un développeur freelance, en Algérie et à distance dans le monde entier.",
      intro: "Je conçois et je développe des sites web et des boutiques en ligne, sans modèle tout fait. Vous parlez directement à la personne qui écrit le code, où que vous soyez.",
      can: [
        ["Sites vitrines", "Des pages qui expliquent ce que vous faites, rapides, et aussi lisibles sur téléphone que sur grand écran."],
        ["Boutiques en ligne", "Produits, tailles, stock, panier et commande. PLATE ne vend jamais deux fois le dernier article, même quand cinq personnes commandent en même temps."],
        ["Blogs et magazines", "Une page d’écriture, des photos, des thèmes et une recherche, pour publier sans développeur. Lumina le fait en anglais et en arabe."],
        ["Visible sur Google", "Des titres clairs, un plan du site, des données structurées et des aperçus de liens font partie du travail, comme sur ce site."],
      ],
      proof: "PLATE est une boutique et Lumina un magazine. Ce sont mes propres projets, et vous pouvez les essayer en ligne.",
      faq: [
        ["Utilisez-vous WordPress ou un modèle ?", "Non. J’écris les sites avec Next.js, React et TypeScript : le design est fait pour vous et il n’y a pas d’extensions à mettre à jour."],
        ["Travaillez-vous avec des clients hors d’Algérie ?", "Oui. Je suis à Mostaganem et je travaille à distance. Un e-mail suffit pour commencer."],
        ["Combien coûte un site web ?", "Cela dépend du nombre de pages et de ce que le site doit faire. Décrivez-le-moi par e-mail et je vous montre d’abord une maquette. Le prix vient ensuite, avant le développement."],
        ["La boutique peut-elle encaisser des paiements ?", "PLATE est une démonstration et n’encaisse rien. Pour une vraie boutique, le service de paiement dépend de votre pays : nous le choisissons d’abord ensemble."],
      ],
    },
  },
  {
    film: "app",
    color: "#0c3335",
    ink: "#e6f0ec",
    projects: ["fatoora", "majlis", "marfa3"],
    en: {
      slug: "web-app-development",
      name: "Custom web applications",
      short: "The tool that replaces your spreadsheet.",
      title: "Custom Web App Developer",
      h1: "Custom web apps, from database to screen",
      description: "Freelance full-stack developer for custom web applications: accounts, invoices, dashboards and internal tools with Next.js and PostgreSQL. Remote, worldwide.",
      intro: "When a spreadsheet is no longer enough, I build the tool that replaces it: the database, the rules, the accounts and the screens people use every day.",
      can: [
        ["Business tools", "Clients, invoices, payments and reports in one place. Fatoora numbers each invoice, locks it and adds up the month."],
        ["First version of a product", "One clear idea turned into something people can sign up for and use, before you spend more on it."],
        ["Communities and members’ areas", "Profiles, posts, comments and notifications, as in Majlis, or a shared library, as in Marfa3."],
        ["Accounts and permissions", "Sign-in, roles, and a server that checks who is asking before each change."],
      ],
      proof: "Fatoora, Majlis and Marfa3 are complete apps with accounts and a real database. I made all three, and you can open them or read their code.",
      faq: [
        ["Which technologies do you use?", "Mostly Next.js, React and TypeScript with PostgreSQL and Prisma. When the work is about data or machine learning, I use Python and FastAPI."],
        ["Do you work remotely?", "Yes, for any country. I am in Mostaganem, Algeria, on GMT+1."],
        ["How do you avoid wrong data?", "Important rules live in the database, not only on the screen. In Fatoora, a test sends 12 requests at once to prove that a limit cannot be passed."],
        ["How much does a web app cost?", "It depends on the screens, the roles and the services to connect. Describe the problem by email and I will show you a design first. The price comes after it, before I build anything."],
      ],
    },
    fr: {
      slug: "application-web-sur-mesure",
      name: "Applications web sur mesure",
      short: "L’outil qui remplace votre tableur.",
      title: "Application web sur mesure",
      h1: "Votre application web, de la base de données à l’écran",
      description: "Développeur full-stack freelance pour applications web sur mesure : factures, clients, comptes et outils de gestion. En Algérie et à distance.",
      intro: "Quand un tableur ne suffit plus, je construis l’outil qui le remplace : la base de données, les règles, les comptes et les écrans utilisés chaque jour.",
      can: [
        ["Outils de gestion", "Clients, factures, paiements et rapports au même endroit. Fatoora numérote chaque facture, la verrouille et calcule le total du mois."],
        ["Première version d’un produit", "Une idée claire transformée en application où l’on peut s’inscrire, avant d’investir davantage."],
        ["Communautés et espaces membres", "Profils, messages, commentaires et notifications, comme dans Majlis, ou une bibliothèque partagée, comme Marfa3."],
        ["Comptes et droits d’accès", "Une connexion, des rôles, et un serveur qui vérifie qui demande avant chaque modification."],
      ],
      proof: "Fatoora, Majlis et Marfa3 sont des applications complètes, avec des comptes et une vraie base de données. Je les ai faites moi-même : vous pouvez les ouvrir ou lire leur code.",
      faq: [
        ["Quelles technologies utilisez-vous ?", "Surtout Next.js, React et TypeScript avec PostgreSQL et Prisma. Pour les données ou le machine learning, j’utilise Python et FastAPI."],
        ["Travaillez-vous à distance ?", "Oui, pour tous les pays. Je suis à Mostaganem, en Algérie, à l’heure GMT+1."],
        ["Comment évitez-vous les erreurs dans les données ?", "Les règles importantes sont dans la base de données, pas seulement à l’écran. Dans Fatoora, un test envoie 12 demandes à la fois pour prouver qu’une limite ne peut pas être dépassée."],
        ["Combien coûte une application web ?", "Cela dépend des écrans, des rôles et des services à relier. Décrivez le problème par e-mail et je vous montre d’abord une maquette. Le prix vient ensuite, avant le développement."],
      ],
    },
  },
  {
    film: "dash",
    color: "#221c52",
    ink: "#efeaff",
    projects: ["cadence", "fatoora"],
    en: {
      slug: "dashboard-development",
      name: "Dashboards and data",
      short: "Your numbers on a few clear screens.",
      title: "Custom Dashboard Developer",
      h1: "Dashboards that answer your weekly questions",
      description: "Freelance developer for custom web dashboards: sales, revenue, signups and retention from your own database. Working remotely, worldwide.",
      intro: "I turn the data you already have into a few screens you can read in a minute, with numbers you can trace back to the rows behind them.",
      can: [
        ["Sales and revenue", "Monthly revenue, growth and payments. In Cadence a price is never overwritten, so last March still has a true answer."],
        ["Users and retention", "Who signed up, who came back each week and where people stop."],
        ["Charts made for the question", "I draw charts for the screen they are on, readable on a phone and in a dark theme."],
        ["Access and export", "Roles that decide who sees or changes what, and CSV files for the people who prefer a spreadsheet."],
      ],
      proof: "Cadence is a full analytics dashboard with sample data. Fatoora shows the same idea for invoices. I made both, and both are online.",
      faq: [
        ["Where can the data come from?", "My projects use PostgreSQL and SQLite. Tell me where your data is now and I will tell you honestly whether I can connect it."],
        ["Why not use Power BI or Google Sheets?", "If one of them answers your question, keep it. A custom dashboard makes sense when your clients need to see it, or when people must act on the data as well as read it."],
        ["Do you also do data science?", "It is what I study. I have trained and tuned a text classifier for Cafeteria AI, and I measure whether a model works before using it."],
        ["How much does a dashboard cost?", "It depends on the number of screens and on the state of the data. Describe both by email and I will show you a design first. The price comes after it, before I build anything."],
      ],
    },
    fr: {
      slug: "tableau-de-bord-sur-mesure",
      name: "Tableaux de bord",
      short: "Vos chiffres sur quelques écrans clairs.",
      title: "Tableau de bord web sur mesure",
      h1: "Un tableau de bord qui répond à vos questions",
      description: "Développeur freelance de tableaux de bord web sur mesure : ventes, revenus, inscriptions, à partir de votre base de données. Travail à distance.",
      intro: "Je transforme les données que vous avez déjà en quelques écrans lisibles en une minute, avec des chiffres que l’on peut vérifier.",
      can: [
        ["Ventes et revenus", "Revenu mensuel, croissance et paiements. Dans Cadence, un prix n’est jamais écrasé : le mois de mars dernier garde son vrai chiffre."],
        ["Utilisateurs et fidélité", "Qui s’inscrit, qui revient chaque semaine et où les gens s’arrêtent."],
        ["Des graphiques faits pour la question", "Je dessine les graphiques pour l’écran où ils se trouvent, lisibles sur téléphone et en thème sombre."],
        ["Accès et export", "Des rôles qui décident qui voit ou modifie quoi, et des fichiers CSV pour ceux qui préfèrent un tableur."],
      ],
      proof: "Cadence est un tableau de bord complet avec des données d’exemple. Fatoora applique la même idée aux factures. J’ai fait les deux, et les deux sont en ligne.",
      faq: [
        ["D’où peuvent venir les données ?", "Mes projets utilisent PostgreSQL et SQLite. Dites-moi où sont vos données et je vous dirai honnêtement si je peux les relier."],
        ["Pourquoi pas Power BI ou Google Sheets ?", "Si l’un d’eux répond à votre question, gardez-le. Un tableau de bord sur mesure est utile quand vos clients doivent le voir, ou quand il faut aussi agir sur les données."],
        ["Faites-vous aussi de la data science ?", "C’est ce que j’étudie. J’ai entraîné et réglé un classifieur de texte pour Cafeteria AI, et je mesure si un modèle fonctionne avant de l’utiliser."],
        ["Combien coûte un tableau de bord ?", "Cela dépend du nombre d’écrans et de l’état des données. Décrivez-les par e-mail et je vous montre d’abord une maquette. Le prix vient ensuite, avant le développement."],
      ],
    },
  },
  {
    film: "bot",
    color: "#e9b23a",
    ink: "#241a04",
    projects: ["cafeteria-ai", "prism"],
    en: {
      slug: "ai-chatbot-development",
      name: "AI chatbots and assistants",
      short: "Answers from your own information, not invented ones.",
      title: "AI Chatbot Developer",
      h1: "AI chatbots that know when to say no",
      description: "Freelance AI chatbot developer. Assistants that answer from your own data, and AI features for websites and apps. Working remotely, worldwide.",
      intro: "I build assistants that answer from your own information, and AI features inside websites and apps. I test how often they are right before people depend on them.",
      can: [
        ["Answers from your own data", "Opening hours, prices, rules and common questions. Cafeteria AI replies with stored answers, never invented ones."],
        ["AI chat inside a product", "Conversations, file attachments, saved history and shared pages, as in PRISM."],
        ["Limits on cost", "A daily quota for each person, counted on the server before the model is called."],
        ["With or without a large model", "Sometimes a small classifier and a good search are cheaper and safer. I will tell you when that is enough."],
      ],
      proof: "Cafeteria AI works with no large language model at all, and PRISM asks one for four different answers at once. I made both, and you can talk to them now.",
      faq: [
        ["Will the chatbot invent answers?", "A general model can. That is why Cafeteria AI only sends stored answers, and says so when a question is outside its subject."],
        ["Which AI models can you use?", "PRISM reaches its models through OpenRouter, so the model can be changed later. For private data, a small model of your own can be the better choice."],
        ["Can it go on the website I already have?", "Often, yes. It depends on how the site is built, so send me the address and I will look."],
        ["How much does a chatbot cost?", "There is the work, and then the price of each answer if it uses a paid model. Tell me what it should answer and I will show you a design first. The price comes after it, before I build anything."],
      ],
    },
    fr: {
      slug: "chatbot-ia",
      name: "Chatbots et intelligence artificielle",
      short: "Des réponses tirées de vos informations, pas inventées.",
      title: "Développeur de chatbot IA",
      h1: "Un chatbot IA qui sait dire non",
      description: "Développeur freelance de chatbots IA : des assistants qui répondent à partir de vos propres données, pour sites et applications. Travail à distance.",
      intro: "Je crée des assistants qui répondent avec vos propres informations, et des fonctions d’IA dans des sites et des applications. Je mesure s’ils ont raison avant que l’on compte sur eux.",
      can: [
        ["Des réponses tirées de vos données", "Horaires, prix, règles et questions fréquentes. Cafeteria AI répond avec des réponses enregistrées, jamais inventées."],
        ["Un chat IA dans un produit", "Conversations, fichiers joints, historique et pages partagées, comme dans PRISM."],
        ["Un coût limité", "Un quota par personne et par jour, compté sur le serveur avant d’appeler le modèle."],
        ["Avec ou sans grand modèle", "Parfois, un petit classifieur et une bonne recherche coûtent moins cher et sont plus sûrs. Je vous le dirai quand cela suffit."],
      ],
      proof: "Cafeteria AI fonctionne sans aucun grand modèle de langage, et PRISM interroge l’IA quatre fois à la fois. J’ai fait les deux, et vous pouvez leur parler dès maintenant.",
      faq: [
        ["Le chatbot peut-il inventer des réponses ?", "Un modèle général, oui. C’est pourquoi Cafeteria AI n’envoie que des réponses enregistrées, et le dit quand une question sort de son sujet."],
        ["Quels modèles d’IA pouvez-vous utiliser ?", "PRISM passe par OpenRouter, donc le modèle peut être changé plus tard. Pour des données privées, un petit modèle à vous peut être un meilleur choix."],
        ["Peut-on l’ajouter à mon site actuel ?", "Souvent, oui. Cela dépend de la façon dont le site est fait : envoyez-moi l’adresse et je regarderai."],
        ["Combien coûte un chatbot ?", "Il y a le travail, puis le prix de chaque réponse si le modèle est payant. Dites-moi à quoi il doit répondre et je vous montre d’abord une maquette. Le prix vient ensuite, avant le développement."],
      ],
    },
  },
];

// The page that shows all of them.
export const hub = {
  en: {
    title: "Web Development Services",
    description: "Web development services by a freelance developer, working remotely worldwide: websites, online shops, custom web apps, dashboards and AI chatbots.",
    h1: "One developer, from the first sketch to the live site",
    intro: "I am a freelance web developer in Mostaganem, Algeria, and I work remotely with people anywhere in the world. These are the four things I build. Each one comes with projects you can open and try.",
    how: "How we would work together",
    steps: [
      ["You write to me", "A few lines are enough: what you do, who it is for and what should be easier."],
      ["We design it", "I ask questions and show you a first design. Once it is what you want, I give you a price. I build nothing before you say yes."],
      ["You watch it grow", "You get a private link early, so you can try the real thing and change your mind while it is still easy."],
      ["It goes online", "I put it on your own address, show you how to use it, and hand over the code."],
    ],
  },
  fr: {
    title: "Services de développement web",
    description: "Services d’un développeur web freelance, en Algérie et à distance : sites web, boutiques en ligne, applications sur mesure, tableaux de bord et chatbots IA.",
    h1: "Un seul développeur, du premier croquis au site en ligne",
    intro: "Je suis développeur web freelance à Mostaganem, en Algérie, et je travaille à distance dans le monde entier. Voici les quatre choses que je construis, chacune avec des projets que vous pouvez essayer.",
    how: "Comment nous travaillerions ensemble",
    steps: [
      ["Vous m’écrivez", "Quelques lignes suffisent : ce que vous faites, pour qui, et ce qui devrait être plus simple."],
      ["Nous le dessinons", "Je pose des questions et je vous montre une première maquette. Quand elle vous convient, je vous donne un prix. Je ne développe rien sans votre accord."],
      ["Vous le voyez grandir", "Vous recevez vite un lien privé, pour essayer le vrai site et changer d’avis pendant que c’est encore facile."],
      ["Il est mis en ligne", "Je l’installe à votre adresse, je vous montre comment l’utiliser et je vous remets le code."],
    ],
  },
};

export const servicePath = (s: Service, french = false) => (french ? `/fr/services/${s.fr.slug}` : `/services/${s.en.slug}`);

export const frenchLines: Record<string, string> = {
  "cafeteria-ai": "Un assistant pour la cafétéria du campus, qui répond à partir de vraies données.",
  "pdf-vocabulary-reader": "Un lecteur de PDF pour Windows qui transforme un livre technique en vocabulaire à retenir.",
  majlis: "Un réseau social calme : les messages dans l’ordre, sans algorithme.",
  prism: "Un chat IA qui découpe une question en quatre points de vue, puis les réunit.",
  fatoora: "La facturation des auto-entrepreneurs algériens, au centime près.",
  marfa3: "Une bibliothèque où l’on range, lit et commente ses livres.",
  cadence: "Un tableau de bord qui montre qui s’inscrit, qui paie et qui part.",
  lumina: "Un magazine où chacun peut écrire, en anglais ou en arabe.",
  plate: "Une boutique de mode avec huit pièces numérotées, et pas une de plus.",
};
