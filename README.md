# Portfolio of Mouaad Benmalti

**Live: [benmaltimouaad.com](https://benmaltimouaad.com)**

My portfolio: nine projects, each with a short film and real screenshots, and four services with a contact form. It is in English. The home page and the service pages are also in French.

- **Built with** Next.js 16, React 19, TypeScript, Tailwind CSS 4 and GSAP
- **Hosted** on Cloudflare as plain files. One small function sends the contact form. No database
- **Cared for:** keyboard use, reduced motion, search engines, small images

The rest of this README is a lesson. It explains how the site works and, more important, why. Every path is a real file you can open.

**Contents:** [Run it](#1-run-build-publish) · [Add a project](#2-add-a-project-or-a-screenshot) · [Tools](#3-the-tools-and-why) · [Folders](#4-folders) · [One page, traced](#5-one-page-from-text-to-html) · [Search engines](#6-how-search-engines-read-it) · [Images](#7-images-and-speed) · [Motion and accessibility](#8-motion-and-accessibility) · [Decisions](#9-five-decisions) · [Practise](#10-practise) · [Can you explain it?](#11-can-you-explain-it)

## 1. Run, build, publish

```bash
npm install
npm run dev      # work on it: http://localhost:3000, updates when you save
npm run build    # write the finished site into out/
npm start        # serve out/ the way Cloudflare does
npm run deploy   # build, then publish to benmaltimouaad.com
```

The last two use **Wrangler**, Cloudflare's command-line tool. It is not in `package.json`, so install it once with `npm install -g wrangler`. To publish, you also need `wrangler login`.

Before you publish, run `npx tsc --noEmit`. It checks the types and writes nothing. Run `npm test` too: it checks the contact form.

**The contact form needs one secret**, the address that receives the messages. This repository is public, so the address is not in it:

- On your computer, write `INBOX=test@example.com` in a file named `.dev.vars`. With `npm start`, no email leaves: the terminal shows what would be sent.
- On Cloudflare, run `npx wrangler secret put INBOX` once. The address must be a verified destination in Cloudflare Email Routing.

Stop `npm start` before you build. On Windows it holds the `out` folder, and the build then fails with `EBUSY`.

## 2. Add a project or a screenshot

Almost all text lives in `content.ts`. An empty string (`""`) hides that part of the site.

**A new screenshot** is two steps:

1. Put a `.webp` file in `public/work`. Wide screens are **1600 x 1000**, phone screens are **780 x 1688**. Aim for less than 150 KB.
2. Add a line to the project's `shots`:

```ts
shots: [
  { src: "/work/majlis-discussion.webp", alt: "A post asking how to…", caption: "Replies are kept to two levels…" },
  { src: "/work/majlis-phone.webp", phone: true, alt: "A post on a phone…" },
],
```

`alt` is what a blind visitor hears instead of the picture, so describe what it shows. `caption` is optional. Use it only when it adds something. One phone screen per project is enough: `components/Shots.tsx` shows only the first.

**A new project** needs these things:

| What | Where |
| --- | --- |
| The text: `slug`, `title`, `line`, `year`, `stack`, `cover`, `alt`, `color`, `ink`, `steps`, `code`, `sections` | `projects` in `content.ts`. TypeScript tells you what is missing |
| A square logo | `public/logos/<slug>.svg` |
| The film, 4:3 and silent, and its first picture | `public/film/<slug>.mp4` and `.webp`. Aim for about 2 MB |
| The second when each of the `steps` starts, then the length of the film | `films` in `components/Scene.tsx`. Without it, the page breaks |
| The picture for link previews, 1200 x 630 | `public/og/<slug>.jpg` |
| A French sentence (optional) | `lines` in `app/fr/page.tsx`. Without it, the French page skips the project |

The `slug` is the name in the address: `plate` gives `/work/plate`. Add `home: true` to list the project on the home page.

If you change a `cover`, make a new preview picture too. The old one still shows the old screen, and nothing will warn you.

## 3. The tools, and why

| Tool | Its job | Why this one |
| --- | --- | --- |
| Next.js 16 | Turns components into pages | One HTML file for each address, and fast links between them |
| React 19 | Describes the interface in pieces | A project row is written once and used in three places |
| TypeScript | Checks the shape of the data | Forget `ink` in a project, and the editor tells you before a visitor sees it |
| Tailwind CSS 4 | Styles | The style sits next to the element. Shared colours and sizes are in `app/globals.css` |
| GSAP | Animation | Many steps in one timeline that can pause, jump and follow the scroll |

### Why plain files and not a server

`next.config.ts` has one important line: `output: "export"`. This is a **static export**: every page is made once, on my computer, during the build. Cloudflare then only hands out files.

- **What it gives:** pages come from a location near the visitor, there is no server to pay for or repair, and very little to attack.
- **What it costs:** nothing can change between two builds. To fix one letter, I build and publish again. A file also cannot receive a message, so the contact form needs a little code (see [Decisions](#9-five-decisions)). And Next.js cannot resize images on demand (`images: { unoptimized: true }`), so I prepare the sizes myself.
- **When a server is better:** when pages depend on who is looking, or when data changes every hour. Fatoora needs one: each person sees their own invoices.

Ask first: *does this page look the same for everyone, until I change it?* If yes, a file is enough.

## 4. Folders

```text
content.ts             all text, links, colours and projects
services.ts            the services I offer, in English and French
seo.tsx                what search engines and link previews read
app/                   the addresses. page.tsx in a folder is a page
  layout.tsx           around every page: fonts, language, "Skip to content"
  globals.css          colours, sizes, shared styles
  work/[slug]/page.tsx one file that makes all nine project pages
  services/            all services, and [slug]/ is one page for each; fr/services/ is the French copy
  fr/page.tsx          the French home page
  sitemap.ts, robots.ts
components/            the pieces: Nav, Row, Scene, Shots, Drawer, Skills…
public/                files copied as they are: work/, og/, logos/, tech/
postbuild.mjs          repairs some file names after a build on Windows
worker/index.ts        the only code on a server: checks the contact form and emails it
worker/www.ts          sends www.benmaltimouaad.com to the address without www (wrangler.www.jsonc)
wrangler.jsonc         Cloudflare: which folder, which domains, what the worker may use
```

The rule behind it: **things that change for the same reason stay together.** A new sentence touches `content.ts`, not five components.

## 5. One page, from text to HTML

Follow `/work/majlis`.

**1. The data.** `content.ts` has an object with `slug: "majlis"`.

**2. The list of pages.** During the build, Next.js asks `app/work/[slug]/page.tsx` which pages exist:

```ts
export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }));
```

`[slug]` in the folder name is a blank to fill in. Eight projects give eight pages.

**3. The page.** For each slug, `Case` finds the project and passes its fields to components: `Scene` gets the steps, `Table` the stack, `Shots` the screens.

**4. The HTML.** React turns all this into text, and Next.js writes it to `out/work/majlis.html`. Open that file: the words are already there, before any JavaScript runs.

**5. The visitor.** Cloudflare sends the file and the browser shows it. Then JavaScript arrives and adds behaviour to the HTML that is already there. This is called **hydration**.

Step 5 needs JavaScript only for some parts. Files that start with `"use client"`, like `Scene.tsx`, are sent to the browser because they move or react to clicks. `Shots.tsx` has no such line. It becomes HTML, and its code stays home.

## 6. How search engines read it

A search engine does not see a design. It reads text and labels.

| What | Why | File |
| --- | --- | --- |
| **Title and description** | The blue link and the grey text in the results. Each page has its own | `meta()` in `seo.tsx`, called by each page |
| **Canonical address** | "This is the real address of this page", for when the same page can be reached in two ways | `alternates` in `meta()` |
| **Link preview** (Open Graph) | The card you see when you share a link in a chat | `openGraph` in `meta()`, pictures in `public/og` |
| **Sitemap** | A list of all the pages, so none is missed | `app/sitemap.ts` |
| **robots.txt** | Says that everything may be read, and where the sitemap is | `app/robots.ts` |
| **JSON-LD** | Facts for machines: this is a person, this is their job, these are their profiles | `personData`, `projectData`, `serviceData` in `seo.tsx` |

**The service pages** exist because a search engine ranks pages, not whole sites. Someone who types "custom web app developer" needs one page about exactly that, so each service in `services.ts` has its own title, its own questions and links to projects that prove it. Four pages with something to say are better than forty that repeat each other: Google can treat those as spam.

**The French pages** are not a translation of the whole site. Only the home page and the service pages exist in both languages, so only those point to each other with `hreflang`. The link must go both ways, or Google ignores it. This label means "the same page, in another language". The other pages do not claim a French version, because there is none.

**The name.** An Arabic name can be written many ways in Latin letters. `me.otherNames` in `content.ts` lists the other spellings, and they go into the JSON-LD as `alternateName`. The about page also says a few of them in a normal sentence, for people and not only for machines.

## 7. Images and speed

Screenshots are the heaviest files here, so they get the most care. These numbers were measured on this site.

**Why WebP.** It is an image format that makes smaller files. The same four covers at the same size:

| Cover, 1600 x 1000 | PNG | JPEG | WebP |
| --- | --- | --- | --- |
| Cafeteria AI | 242 KB | 94 KB | **55 KB** |
| PDF Vocabulary Reader | 428 KB | 209 KB | **116 KB** |
| Fatoora | 463 KB | 138 KB | **67 KB** |
| Cadence | 334 KB | 142 KB | **70 KB** |

JPEG and WebP used the same quality setting, 86.

**Why 2x.** Many screens use two or more real dots for each CSS pixel. A picture with only one dot per pixel looks soft there, and small text suffers first. So I take each screenshot at double density: a window of 1280 x 800 gives 2560 x 1600 dots. Then I reduce it to 1600 wide, a compromise between sharp and light. Phone screens stay at the full 780.

**Why `width` and `height`.** They tell the browser the shape of the picture before it arrives, so it can keep the space free. Without them, text can jump down when a picture loads. That jump is called **layout shift**. Google calls a score under 0.1 good. In my tests the project pages scored between 0 and 0.004, and `/projects` stayed under 0.05.

**Why lazy loading.** A lazy picture is downloaded only when the visitor scrolls near it. `next/image` does this by default. On a phone, opening the Majlis page downloads 1 screenshot (about 70 KB). Reading to the end downloads all 4 (about 290 KB).

The first cover on `/projects` is the exception: `loading="eager"` in `Drawer.tsx`. It is near the top, so waiting would only make it late.

## 8. Motion and accessibility

**How GSAP is used**

- `Reveal.tsx` brings in the big name, and darkens sentences as you scroll.
- `OpenLink.tsx` makes a project's colour grow to fill the screen. If the next page never arrives, a timer removes the colour after 6 seconds. An animation must never trap anyone.
- `useGSAP` cleans up when a component leaves the page.

**How the films work**

`Scene.tsx` plays a normal `<video>`. On every frame it reads `currentTime` and finds the step that has started, so the captions can never drift away from the picture. Each caption is a button that sets `currentTime`. There is also a Pause button, because a visitor must be able to stop things that move. The page first downloads the whole film (about 2 MB) and plays it from memory. Cloudflare's static files cannot send only a part of a file, and Safari and jumping to a step both need that.

**Reduced motion.** Some people feel sick when things move, and their system has a setting for it. The site respects it:

```ts
gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => { … });
```

The code inside runs only if the visitor has *not* asked for less motion. In `Scene.tsx` nothing plays by itself: each caption shows a still picture from its step. The information stays, only the movement goes.

**Keyboard and screen readers**

- `:focus-visible` in `globals.css` draws a line around the link you reach with Tab.
- The first Tab on any page shows "Skip to content".
- On `/projects`, folders cover each other. `uncover()` in `Drawer.tsx` brings back a covered folder when you Tab to it. Otherwise you would be on a link you cannot see.
- Each screenshot on a project page has real `alt` text. On `/projects` the same covers have `alt=""`, because the title is right next to them and hearing both would be noise.

## 9. Five decisions

**One file for the content**
*Problem:* text and links change often. *Options:* write them in the components, use a CMS (a website for editing content), or use one typed file. *Choice:* `content.ts`. *Cost:* only someone who can edit code can change a word. *The CMS is better when* people who do not code must publish.

**Films, not animations drawn in code**
*Problem:* show how a project works in a few seconds, and make people want to look. *Options:* a screen recording, HTML moved by GSAP, or a film. *Choice:* first GSAP, then films. The photos were made with an image model, and the movement and the text were drawn on a canvas. `Scene.tsx` went from 395 lines to about 80. *Cost:* about 2 MB for each project page, and text inside a film cannot be read by a screen reader, so the captions stay real text on the page. *Drawing in code is better when* the picture must react to the visitor or change often.

**Two layouts for the screenshots**
*Problem:* a wide screen and a phone screen have very different shapes. *Options:* the same card for all, a carousel, or a layout that depends on what the project has. *Choice:* the last one, in `Shots.tsx`. With a phone screen, it stands in a coloured column and stays in view while the wide ones scroll past. Without one, the wide screens step from side to side. *Cost:* two cases to test. *A carousel is better when* there are many similar pictures.

**A small script instead of another tool**
*Problem:* on Windows, the export writes some page data under names that the browser does not ask for, so links fail. *Options:* build on Linux, wait for a fix, or rename the files. *Choice:* `postbuild.mjs`, about 20 lines. *Cost:* it depends on how Next.js names files today, so check it after an upgrade. *Building on Linux is better when* a team publishes from one shared machine.

**A contact form without a form company**
*Problem:* receive messages on a site made of files. *Options:* only an email link, a form service, or a small function. *Choice:* `worker/index.ts`, one function on Cloudflare, which already hosts the site and can send email to my own verified address for free. *Cost:* I must stop bad input and robots myself. *A form service is better when* you need file uploads, a team inbox or a list of old messages.

Read `worker/index.ts` slowly, because it shows the most important rule of web security: **never trust what the browser sends.** The page already checks the fields, but that is only to help people. Anyone can send a request without opening the page, so the server checks everything again:

| Danger | What stops it |
| --- | --- |
| Another website posts to my form | The `Origin` header must be my own site |
| Someone adds `Bcc:` with a line break, and uses my form to send spam | Line breaks are removed from the name, and an email address cannot contain one |
| A robot fills in every field | A hidden field, `website`. A person never sees it. If it is filled in, nothing is sent |
| One person sends 100 messages | Four in a minute for each IP address, then the answer is `429` |

**The service films** follow the same idea as the project films: pictures made with an image model, then moved with canvas code, 12 pictures a second, like stop motion. The last picture runs into the first, so they repeat without a jump. `Film.tsx` loads a film only when it is near the screen, stops it when it leaves, and does not start it for someone who asked for less motion.

## 10. Practise

Before each one, write down what you expect. Then compare.

1. **Easy: change a colour.** Give one project a new `color` and `ink`. *Start:* `content.ts`. *It works when* the text is still easy to read: check that the contrast is at least 4.5 to 1. In how many places did the colour change?
2. **Easy: add a screenshot.** Add one more wide screen to PLATE. *Start:* `public/work`, then `shots`. *It works when* the Network tab of your browser shows it loading only after you scroll.
3. **Medium: catch a missing file.** Make the build fail if an image named in `content.ts` does not exist. *Start:* a small script next to `postbuild.mjs`. *Hint:* `existsSync`. *It works when* a wrong name stops `npm run build` with a clear message.
4. **Medium: when was it updated?** Give each project a date and put it in the sitemap. *Start:* the `Project` type, then `app/sitemap.ts`. *Hint:* the field is called `lastModified`. *It works when* `out/sitemap.xml` shows the dates. Why is "the date of the build" a bad answer?
5. **Hard: one project in French.** Make `/fr/work/fatoora`. *Start:* `app/work/[slug]/page.tsx` and `meta()`. *Think first:* where does the French text live, so that nothing is copied? *It works when* both pages point to each other with `hreflang`.
6. **Hard: one more field.** Add an optional "When do you need it?" to the contact form. *Start:* write the test first in `worker/index.test.ts`, and watch it fail. Then change `worker/index.ts`, and the page last. *It works when* the answer is in the email, a text of 5,000 letters is refused, and an empty answer is fine.

## 11. Can you explain it?

Say your answer out loud first, then open it.

<details><summary>What is the difference between a static export and server rendering?</summary>

A static export makes the HTML once, during the build. Server rendering makes it for each request. Static is faster to deliver and simpler to run. A server can show different or fresh data to each visitor.
</details>

<details><summary>Next.js uses JavaScript. How can a search engine read the page without running it?</summary>

The build already wrote the text into the HTML file. JavaScript comes later and only adds behaviour.
</details>

<details><summary>When do you write "use client"?</summary>

When a component needs the browser: state, effects, clicks, or GSAP. I keep it on small pieces, because their code must be downloaded. `Shots.tsx` does not need it, `Scene.tsx` does.
</details>

<details><summary>How do you stop a page from jumping while images load?</summary>

Give every image a `width` and a `height`. The browser works out the shape and keeps the space before the file arrives.
</details>

<details><summary>Should every image be lazy?</summary>

No. An image that is visible at once should load at once, or the page feels slower. Lazy loading is for what is further down.
</details>

<details><summary>What do you do for a visitor who asked for reduced motion?</summary>

I remove the movement and keep the information. The film stays still and shows one picture of each step, and the visitor chooses the step.
</details>
