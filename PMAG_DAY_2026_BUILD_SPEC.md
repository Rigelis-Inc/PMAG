# PMAG Day 2026 Single-Screen Web Experience

## Codex Build Specification

Build a production-quality, responsive, single-page and primarily single-screen
web experience for **PMAG Day 2026**, organised by the Pharmaceutical
Manufacturers Association of Ghana.

Read this document completely before writing code. Inspect all supplied assets
before choosing final filenames, crops or layout values. Do not redraw, rename
visually, recolour or distort official logos. Do not replace official portraits
with unrelated web images.

---

## 1. Project outcome

Create a premium digital event composition that feels like a modern,
high-budget national pharmaceutical industry event page.

This is not a conventional multi-section landing page. It should behave like an
interactive digital event poster:

- one URL;
- no navigation;
- no registration button;
- no form;
- no programme listing;
- no long speeches;
- no separate routes;
- no backend or database;
- no unnecessary vertical scrolling on normal desktop displays;
- concise event information;
- three featured personalities;
- a controlled rotating sponsorship showcase.

The design should be serious, confident and modern. It must not look like a
crowded printed flyer or a generic AI-generated landing page.

---

## 2. Recommended technology

Use:

- Vite;
- React;
- TypeScript;
- custom CSS;
- Motion for React;
- Lucide React only for simple date, time and location icons.

Do not add:

- Next.js;
- Tailwind CSS;
- a component library;
- a backend;
- a database;
- a CMS;
- GSAP unless a genuine Motion limitation is found;
- an analytics or tracking package;
- a registration flow.

Use `npm` unless the existing project already uses another package manager.

Suggested setup:

```bash
npm create vite@latest pmag-day-2026 -- --template react-ts
cd pmag-day-2026
npm install
npm install motion lucide-react
```

If the repository already exists, use its existing structure and package
manager instead of recreating it.

---

## 3. Primary display model

Target a polished **1920 x 1080** desktop composition first.

Use a viewport-based shell:

```css
min-height: 100svh;
height: 100dvh;
overflow: hidden;
```

The desktop page should be divided approximately as follows:

- upper event composition: 70-72%;
- lower sponsor showcase: 28-30%.

The event composition remains visible while the lower sponsor stage changes.

For very short screens where readable content cannot fit safely, allow a
controlled vertical fallback rather than clipping content:

```css
@media (max-height: 700px) {
  /* allow minimal scrolling and preserve readable typography */
}
```

Do not shrink important copy below a readable size merely to claim everything
fits.

---

## 4. Official event content

### Organiser

**Pharmaceutical Manufacturers Association of Ghana (PMAG)**

### Event identity

**PMAG Day 2026**

### Lead question

**Is Another Pandemic Possible?**

### Supporting question

**How prepared is Ghana?**

### Short event statement

Use this concise version:

> Ghana's pharmaceutical manufacturers, policymakers and industry leaders
> gather to shape the future of local pharmaceutical manufacturing, medicine
> security and pharmaceutical sovereignty.

### Official theme

> Advancing Ghana's Pharmaceutical Sovereignty Through Innovation, Requisite
> Skills Mix and Quality Industrial Value Chain for Economic Transformation.

The theme is important but long. Present it in a compact theme block and do not
give it the same visual weight as the lead question.

### Event details

- **Date:** Tuesday, 28 July 2026
- **Time:** 9:00 AM
- **Venue:** Alisa Hotel, Accra
- **Attendance note:** Strictly by Invitation

Do not display a Register button. Do not write "Limited seats" unless the client
later confirms that public registration is allowed.

### Social tag

If space permits, use only:

`#PMAGDay2026`

Do not reproduce the long social-media hashtag list.

---

## 5. Featured personalities

Feature exactly these three people:

1. **H.E. John Dramani Mahama**
   - Role label: `Keynote Address`
   - Supporting title: `President of the Republic of Ghana`
   - Visual priority: highest

2. **Dr. Samuel Amo Tobbin**
   - Role label: `Address by the President of PMAG`
   - Supporting title: `President, PMAG`
   - Visual priority: secondary

3. **Dr. (Pharm) Kofi Addo-Agyekum**
   - Role label: `Welcome Address`
   - Supporting title: `Vice President, PMAG & Organising Committee Chairperson`
   - Visual priority: secondary

Do not add the Minister for Health or other brochure personalities to this
initial composition.

### Portrait treatment

- Use the supplied official portraits.
- Mahama should be central or visually dominant at approximately 110-120% of
  the other portrait scale.
- Tobbin and Kofi should support the composition on either side.
- Preserve natural skin tones and official clothing colours.
- Do not apply beauty filters, face alterations or stylised AI effects.
- Use subtle blue rim light, controlled shadow and/or a soft radial halo to
  separate portraits from the background.
- Keep name and role labels readable without covering faces.
- Kofi's source is lower resolution; do not enlarge it beyond what remains
  sharp.

Expected portrait assets include:

- a transparent portrait of H.E. John Dramani Mahama;
- a transparent portrait of Dr. Samuel Amo Tobbin;
- a transparent portrait of Dr. Kofi Addo-Agyekum.

Locate the supplied files by subject if their filenames differ.

---

## 6. PMAG brand assets

The PMAG identities are not sponsor logos.

Use:

- the **PMAG association logo** as the smaller organiser mark;
- the **PMAG Day 2026 logo** as the dominant event mark.

Prefer the supplied SVG versions when available. Use PNG fallback files only
where required.

The vertical PMAG association logo contains light/white areas. Place it on a
small light identity tile or an area where all elements remain legible. Do not
force it directly onto a dark background if visibility suffers.

The PMAG Day 2026 logo can sit directly on the hero background if its supplied
transparent version remains legible.

---

## 7. Art direction

### Concept

**National pharmaceutical sovereignty and future readiness**

### Visual character

- premium;
- institutional;
- modern;
- calm and authoritative;
- health-industry focused;
- Ghanaian without excessive flag decoration.

### Background

Build the background primarily with CSS:

- deep navy base;
- controlled blue-to-cyan radial glows;
- subtle grid or laboratory-panel structure;
- faint molecular circles, capsule geometry or data-line motifs;
- one soft illuminated zone behind the portraits;
- generous negative space around the headline.

Do not use a busy stock photo unless the client supplies or approves one.
Do not use AI-generated doctors, pills, laboratory workers or factories.

### Suggested design tokens

```css
:root {
  --navy-950: #03102b;
  --navy-900: #071b46;
  --blue-800: #123b8c;
  --blue-600: #1677d2;
  --cyan-400: #27c6e8;
  --white: #ffffff;
  --ice-100: #edf7ff;
  --muted: #a9bdd3;
  --gold: #f4c84a;
  --ghana-red: #ce2939;
  --ghana-yellow: #f5d547;
  --ghana-green: #159447;
  --glass-border: rgba(255, 255, 255, 0.16);
  --glass-fill: rgba(255, 255, 255, 0.08);
}
```

Use Ghana red, yellow and green only as restrained accents, such as a thin
three-colour rule. Do not turn the whole background into a flag.

### Typography

Use a strong geometric or neo-grotesk heading face and a highly readable body
face. Suitable pairings include:

- Archivo + Manrope;
- Sora + Inter;
- Space Grotesk + Inter.

Self-host font files when supplied. Otherwise use a reliable web-font import
with sensible system fallbacks.

Use fluid type:

```css
font-size: clamp(...);
```

The lead question should be the strongest text element. Avoid excessive
uppercase text and extreme letter spacing.

---

## 8. Desktop composition

### Upper event area

Use an asymmetrical two-zone composition:

#### Left zone

- PMAG organiser identification;
- PMAG Day 2026 event mark;
- lead question;
- supporting question;
- short event statement;
- compact official-theme block;
- event date, time and venue.

#### Right zone

- three-person portrait composition;
- Mahama central/dominant;
- Tobbin and Kofi supporting;
- restrained name/role plates.

The portrait zone may slightly overlap the boundary between the event area and
sponsor stage to add depth, but faces and names must never overlap sponsor
content.

### Event details strip

Use three concise icon-label groups:

- calendar + date;
- clock + time;
- map pin + venue.

The attendance note can be a small text badge:

`STRICTLY BY INVITATION`

---

## 9. Sponsor experience

Do not place all sponsors on screen simultaneously.

Build one lower sponsor stage that rotates through three states while the upper
event composition remains fixed.

### Sponsor state 1: Title and Platinum

Duration: approximately 7 seconds.

#### Title Sponsor

Treat this as one partnership/funding cluster:

- European Union;
- German Government;
- GIZ;
- PharmaVax.

Use the official combined lock-up if supplied. Do not improvise the order or
relative sizing of institutional partner logos.

#### Platinum Sponsor

- Entrance Pharmaceutical and Research Centre.

Show the Title Sponsor cluster most prominently, with the Platinum Sponsor at a
clearly secondary but still premium size.

### Sponsor state 2: Gold

Duration: approximately 7 seconds.

Gold sponsors:

1. Ernest Chemists Limited
2. M & G Pharmaceuticals Ltd
3. LabMart Limited
4. NHIA
5. Kofikrom Pharmacy Limited
6. Atlantic / PharmaNova Limited

Show six static logo cards in a balanced row or 3 x 2 grid. Preserve equal
visual weight, not equal raw width.

### Sponsor state 3: Supporting sponsors

Duration: approximately 10 seconds.

#### Silver sponsors

1. Phyto-Riker (GIHOC) Pharma Ltd
2. Unichem Industries Ltd
3. NK Pharma Limited
4. Dannex Ayrton Starwin PLC
5. O. A. & J. Pharmaceutical Limited

Display supplied Silver logos in a slow, seamless horizontal ticker.

Implementation requirements:

- duplicate the logo sequence in the DOM for a seamless loop;
- move at a calm speed;
- use soft edge masks;
- pause on hover and keyboard focus;
- do not animate with React state on every frame;
- use CSS keyframes or Motion transforms;
- disable motion under `prefers-reduced-motion`.

#### Bronze sponsors

1. New Global Pharmaceuticals Ltd
2. GR Industries Ltd
3. J. M. Addo & Sons Pharmaceuticals Ltd
4. Unicom Chemist Ltd
5. Pharmatrust Ltd

#### Brass sponsors

1. Omer Investment Limited
2. Kash Chemist Limited
3. Kafnam Company Limited
4. Propharm Chemist Limited
5. Arise Foods Ltd
6. Rockmer Pharma Ltd - confirm official spelling
7. Regimanuel Gray Estate Ltd - confirm official company wording
8. MES Equipment Limited
9. Onart Pharmacy Limited

Current agreed default: Bronze and Brass sponsors display as carefully styled
text names rather than a dense logo wall. Retain any supplied lower-tier logos
in the asset directory for possible later client approval.

Use two compact typographic lines or columns:

`BRONZE — name · name · name`

`BRASS — name · name · name`

Do not reduce the names to unreadably small text.

### Sponsor navigation and timing

Show subtle sponsor-state labels or indicators:

`TITLE & PLATINUM` · `GOLD` · `SUPPORTING PARTNERS`

Requirements:

- auto-advance;
- allow pointer and keyboard selection;
- stop or delay auto-advance briefly after manual selection;
- pause when the tab is hidden;
- use an understated progress line;
- avoid large carousel arrows.

---

## 10. Current sponsor asset inventory

The current starter assets include:

### Gold

- M & G Pharmaceuticals Ltd.

### Silver

- Unichem Ghana Group artwork for Unichem Industries Ltd;
- Dannex Ayrton Starwin PLC / DAS Pharma;
- NK Pharma Limited;
- O. A. & J. Pharmaceutical Limited.

### Bronze

- GR Industries Ltd.

### Brass

- MES Equipment Limited;
- Kafnam Company Limited;
- Rockmer Pharma Ltd.

### Unclassified

- Luex.

Do not assign Luex to a tier until the client confirms it.

Known asset notes:

- O. A. & J. is low resolution; keep its rendered size modest.
- The MES artwork also says MES Chemicals Limited; confirm whether both names
  should remain visible.
- The sponsor list previously used "Rokmer Pharmacy Ltd", while the supplied
  logo says "Rockmer Pharma Ltd". Prefer the official logo wording visually and
  flag the discrepancy.

Missing sponsor logos must not be replaced with guessed or web-scraped marks.
Use polished text placeholders during development and replace them only when
official assets arrive.

---

## 11. Suggested project structure

```text
pmag-day-2026/
├── public/
│   └── assets/
│       ├── brand/
│       ├── portraits/
│       └── sponsors/
│           ├── title/
│           ├── platinum/
│           ├── gold/
│           ├── silver/
│           ├── bronze/
│           └── brass/
├── src/
│   ├── components/
│   │   ├── BrandHeader.tsx
│   │   ├── EventCopy.tsx
│   │   ├── EventDetails.tsx
│   │   ├── SpeakerComposition.tsx
│   │   ├── SpeakerLabel.tsx
│   │   ├── SponsorStage.tsx
│   │   ├── SponsorTabs.tsx
│   │   ├── PremiumSponsors.tsx
│   │   ├── GoldSponsors.tsx
│   │   ├── SilverTicker.tsx
│   │   └── SupportingNames.tsx
│   ├── data/
│   │   ├── speakers.ts
│   │   └── sponsors.ts
│   ├── styles/
│   │   ├── tokens.css
│   │   ├── global.css
│   │   ├── event.css
│   │   └── sponsors.css
│   ├── App.tsx
│   └── main.tsx
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

Keep sponsor and speaker data separate from presentation code so later assets
can be added without rewriting components.

---

## 12. Suggested TypeScript data model

```ts
export type SponsorTier =
  | "title"
  | "platinum"
  | "gold"
  | "silver"
  | "bronze"
  | "brass";

export interface Sponsor {
  id: string;
  name: string;
  tier: SponsorTier;
  logo?: string;
  alt: string;
  status?: "confirmed" | "placeholder" | "needs-confirmation";
  note?: string;
}

export interface Speaker {
  id: string;
  name: string;
  role: string;
  title: string;
  image: string;
  imageAlt: string;
  priority: "primary" | "secondary";
}
```

Do not hard-code sponsor cards individually inside JSX.

---

## 13. Motion direction

Motion must feel ceremonial and polished, not playful.

### Initial entrance

Total duration: approximately 1.8-2.4 seconds.

Suggested sequence:

1. PMAG identity fades in.
2. Event mark resolves into position.
3. Lead question rises by 16-24 pixels and fades in.
4. Supporting copy follows.
5. Speaker portraits enter with subtle depth and stagger.
6. Event details settle into place.
7. Sponsor stage begins after the hero is stable.

### Ongoing movement

Allowed:

- very slow background glow drift;
- a restrained sponsor progress indicator;
- silver-logo ticker;
- subtle sponsor-state crossfades.

Avoid:

- bouncing;
- excessive parallax;
- rapid zooms;
- spinning icons;
- continuous portrait floating;
- glowing every element;
- animated text that delays reading.

### Reduced motion

Under `prefers-reduced-motion: reduce`:

- remove entrance translation;
- replace transitions with near-instant fades;
- stop the Silver ticker and show a static wrapped row;
- keep all sponsor content accessible.

---

## 14. Responsive behaviour

### Large desktop: 1440 px and above

- two-zone hero;
- three portraits composed as a group;
- sponsor stage in a horizontal lower band;
- no vertical scroll under normal heights.

### Laptop and tablet landscape

- reduce portrait overlap;
- tighten theme copy;
- keep all event details visible;
- maintain sponsor stage readability.

### Tablet portrait

- event copy at the top-left/top;
- compact portrait group beneath or beside it;
- sponsor panel remains at the bottom;
- reduce decorative layers before reducing text size.

### Mobile portrait

Remain one webpage and preserve the digital-poster concept:

- compact organiser/event identity row;
- shortened visual hierarchy with the same official copy;
- portraits in a tight three-person composition;
- Mahama still dominant;
- event details in a compact row or 2 x 2 grid;
- sponsor stage occupies the lower portion and continues rotating.

Use `100svh`/`100dvh` carefully to account for mobile browser chrome.

If a small or short device cannot fit the information legibly, allow minimal
vertical scrolling. No content may overlap, clip or become unreadable.

---

## 15. Accessibility

Requirements:

- semantic landmarks;
- a real `h1` for the lead question;
- meaningful `alt` text for official portraits and logos;
- decorative background elements use empty alt text or CSS;
- keyboard-accessible sponsor-state controls;
- visible focus styles;
- colour contrast meeting WCAG AA;
- no text baked into new decorative images;
- no content available only through animation;
- sponsor ticker must pause on interaction;
- support `prefers-reduced-motion`;
- do not rely on colour alone to communicate sponsorship tiers.

Suggested portrait alt text:

- `H.E. John Dramani Mahama, keynote speaker`
- `Dr. Samuel Amo Tobbin, President of PMAG`
- `Dr. Kofi Addo-Agyekum, Vice President of PMAG`

---

## 16. Performance

Targets:

- production build succeeds with no TypeScript errors;
- no console errors or warnings;
- responsive images;
- SVG logos preferred;
- raster assets converted to efficient WebP/PNG where transparency or brand
  fidelity requires it;
- avoid shipping the original brochure PDFs in the production bundle;
- lazy loading is unnecessary for above-the-fold portraits, but preload only
  truly critical imagery;
- avoid layout shift by defining image dimensions or aspect ratios;
- avoid animation of layout-triggering properties;
- use transform and opacity for motion;
- keep the final static bundle lightweight.

Do not overcompress logos until text becomes blurry.

---

## 17. Browser and quality testing

Test at minimum:

- 1920 x 1080;
- 1440 x 900;
- 1366 x 768;
- 1024 x 768;
- 768 x 1024;
- 390 x 844;
- 360 x 800.

Test:

- current Chrome;
- current Edge;
- current Safari/WebKit behaviour where possible;
- keyboard-only navigation;
- reduced-motion mode;
- slow network asset loading;
- missing optional sponsor logos;
- browser zoom at 125% and 150%.

---

## 18. Acceptance criteria

The implementation is complete only when:

- the page is one route and has no navigation or registration button;
- the official event question, theme, date, time and venue are correct;
- the three approved personalities and roles are correct;
- Mahama is visibly the keynote and primary portrait;
- PMAG and PMAG Day identities are not treated as sponsors;
- sponsor states rotate without hiding the event information;
- Title/Platinum and Gold receive stronger visual prominence;
- Silver logos move smoothly and accessibly;
- Bronze and Brass names remain legible;
- unconfirmed sponsors are not assigned guessed logos or tiers;
- no supplied logo is stretched, recoloured or distorted;
- the 1920 x 1080 view fits without ordinary vertical scrolling;
- small-screen fallback never clips or overlaps content;
- reduced-motion mode works;
- all controls are keyboard accessible;
- no console errors exist;
- `npm run build` succeeds;
- the final page looks designed, not template-generated.

---

## 19. Current open confirmations

Keep these as data notes or a short `TODO.md`; do not block the initial build:

1. Luex sponsorship tier.
2. Whether MES Chemicals should remain in the MES artwork.
3. Rockmer/Rokmer official company wording.
4. Regimanuel Gray Estate official company wording.
5. Final official logo lock-up for EU, German Government, GIZ and PharmaVax.
6. Missing Platinum, Gold, Silver and other sponsor logos.
7. Whether the client wants lower-tier logos displayed after all, rather than
   names only.

---

## 20. Instructions to Codex

1. Inspect the repository and supplied assets before coding.
2. Preserve all existing user files and do not overwrite original assets.
3. Build the complete first working version, not a wireframe.
4. Use real supplied portraits and logos from the start.
5. Use polished text placeholders only for missing official logos.
6. Keep all content in typed data files.
7. Implement responsive and reduced-motion behaviour in the first version.
8. Run formatting, linting and the production build.
9. Open the page at the required viewport sizes and visually inspect it.
10. Fix all overlaps, clipping, weak contrast, distorted assets and awkward
    spacing before handoff.
11. Report:
    - what was built;
    - which assets were used;
    - which sponsor assets remain missing;
    - commands to run locally;
    - build/test results;
    - any remaining client confirmations.

The first delivery should already feel presentation-ready at 1920 x 1080 while
remaining robust on laptops, tablets and mobile devices.
