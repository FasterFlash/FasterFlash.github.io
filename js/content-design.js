/* =========================================================
   Tarun Challa — DESIGN side content.
   ALL Design-side words, images and links live here.
   Edit text here only; js/studio.js turns it into the page.

   - `**bold**` works in text.
   - image: path to a web-sized picture (images/web/...). The
     "-t" version is the small thumbnail; studio.js picks it
     automatically when it exists (set thumb: to override).
   - Anything without an image is simply not shown (no empty slots).
   - Section order = wheel order. color = wedge + page tint.
   ========================================================= */
window.PORTFOLIO_DESIGN = {
  sections: [

    /* ---------- 01 RED: About ---------- */
    {
      id: "about",
      label: "About",
      tip: "About",
      color: "#e8302a",
      kicker: "Hi, I'm Tarun.",
      heading: "I design identities that hold up from a phone screen to a 100 ft banner.",
      paragraphs: [
        "I was **Design Director of TantraFiesta 2025**, IIIT Nagpur's fest: I built the visual identity from scratch in **30 days** and led the team that carried it across **20+ assets**, from social posts to merch to print.",
        "HCI is my core specialisation. On the UI/UX side I work with personas, heuristic evaluation, usability tests and Figma prototypes.",
        "I also build data pipelines (that's the other side of this site), so I like systems: one identity, many formats, no drift."
      ],
      stats: [
        { value: "20,000+", label: "footfall at TantraFiesta 2025" },
        { value: "20+", label: "assets in one identity" },
        { value: "30 days", label: "from blank page to print" },
        { value: "2nd", label: "of 8 teams, 12-hour Designathon" }
      ],
      tools: ["Figma", "Canva"],
      meta: "B.Tech CSE · IIIT Nagpur · 2027",
      photo: { src: "images/web/me-design.webp", alt: "Tarun Challa in a green hoodie", tag: "hi, that's me" },
      actions: [
        { label: "See selected work", to: "work" },
        { label: "Say hello", to: "contact" }
      ]
    },

    /* ---------- 02 ORANGE: Selected work ---------- */
    {
      id: "work",
      label: "Work",
      tip: "Selected work",
      color: "#ff7f11",
      kicker: "Selected work",
      heading: "Eight pieces from TantraFiesta 2025.",
      intro: "Click any piece to see it large.",
      timelineTitle: "How I got here",
      // oldest first; big: true = the highlight node
      timeline: [
        { when: "Aug 2024 – Aug 2025", role: "Illustration Designer", org: "Strokes Design Club" },
        { when: "Sep – Oct 2024", role: "Design Member", org: "TantraFiesta 2024" },
        { when: "Nov 2024 – Jan 2025", role: "Design Lead", org: "Kshitij 2025" },
        { when: "Aug – Oct 2025", role: "Design Director", org: "TantraFiesta 2025", big: true, to: "tantrafiesta" },
        { when: "Dec 2025", role: "Design Mentor", org: "Kshitij 2026" },
        { when: "Jan 2026", role: "Organiser", org: "Rebranding Wars, E-Summit (E-Cell)" }
      ],
      pieces: [
        { title: "100 ft roll-on banner", image: "images/web/tf-banner100.webp", thumb: "images/web/tf-banner100-top-t.webp",
          context: "The biggest canvas of the fest. I took it to the printer myself. Shown here cut into four panels, read left to right." },
        { title: "Print-ready posters", image: "images/web/tf-posters.webp",
          context: "Event posters in one system, sized and finished for print." },
        { title: "Hoodie + tee", image: "images/web/tf-merch.webp",
          context: "Merch for the people who ran the fest: the core team got both, juniors got the tee." },
        { title: "Social media set", image: "images/web/tf-posts.webp",
          context: "12 of 25 event posts, all in the same identity." },
        { title: "Certificates", image: "images/web/tf-certificates.webp",
          context: "The certificate set, built on the fest identity." },
        { title: "Welcome gate arch", image: "images/web/tf-gate.webp",
          context: "The entrance arch: the first thing 20,000+ visitors walked through." },
        { title: "ID cards", image: "images/web/tf-ids.webp",
          context: "Personalised team IDs with name and role up front." },
        { title: "Standees", image: "images/web/tf-standees.webp",
          context: "Standee designs for the venue." }
      ]
    },

    /* ---------- 03 YELLOW: TantraFiesta case study ---------- */
    {
      id: "tantrafiesta",
      label: "TantraFiesta",
      tip: "TantraFiesta 2025 case study",
      color: "#ffcf1a",
      kicker: "Case study · Design Director · Aug–Oct 2025",
      heading: "TantraFiesta 2025: one identity, 30 days, every format.",
      insta: { label: "See the fest on Instagram · @tantrafiesta", url: "https://www.instagram.com/tantrafiesta/" },
      stats: [
        { value: "30 days", label: "everything from scratch" },
        { value: "20+", label: "assets" },
        { value: "8+", label: "teams coordinated" },
        { value: "20,000+", label: "footfall" }
      ],
      chapters: [
        {
          kind: "pair",
          title: "Moodboard and palette first",
          text: "Before a single poster, I set the mood and the colours. The theme was **Dark Matter Eclipse: Exploring the Unexplored**, so deep space, eclipse reds and a sharp TF mark.",
          images: [
            { src: "images/web/tf-moodboard.webp", caption: "Moodboard" },
            { src: "images/web/tf-logo-palette.webp", caption: "Logo and palette" }
          ]
        },
        {
          kind: "range",
          title: "One identity, every format",
          text: "The same palette, type and mark, stretched from a phone screen to a gate arch. Scroll sideways, click to enlarge.",
          images: [
            { src: "images/web/tf-posts.webp", caption: "Social posts" },
            { src: "images/web/tf-poster-guide.webp", caption: "Poster guide" },
            { src: "images/web/tf-posters.webp", caption: "Print-ready posters" },
            { src: "images/web/tf-unstop.webp", caption: "Unstop banners" },
            { src: "images/web/tf-mails.webp", caption: "Marketing mails" },
            { src: "images/web/tf-standees.webp", caption: "Standees" },
            { src: "images/web/tf-gate.webp", caption: "Welcome gate arch" },
            { src: "images/web/tf-ids.webp", caption: "ID cards" },
            { src: "images/web/tf-merch.webp", caption: "Hoodie + tee" },
            { src: "images/web/tf-certificates.webp", caption: "Certificates" }
          ]
        },
        {
          kind: "list",
          title: "The 30 days",
          text: "Everything here went from blank page to delivered in 30 days. Fifteen kinds of deliverable:",
          items: ["Social media", "LinkedIn", "Banners", "Standees", "Flex prints", "Hoodie", "T-shirt", "Bottle", "Book", "Pens", "Diaries", "IDs", "Pamphlets", "Brochure", "Certificates"]
        },
        {
          kind: "banner",
          title: "The 100 ft banner, in real life",
          text: "The biggest piece of the fest. I went to the printer myself to get it right.",
          image: { src: "images/web/tf-banner100.webp", caption: "The 100 ft roll-on, cut into four panels" }
        },
        {
          kind: "team",
          title: "How I led it",
          text: "I owned the identity and was the **single point of contact** for every other team. Production went to the juniors; I delegated, reviewed and kept it all in one voice.",
          tree: [
            { label: "Supervisor", n: 1 },
            { label: "Me + 2 co-leads", n: 3, me: true },
            { label: "Junior designers", n: 12 }
          ],
          side: "8+ other teams came to one person: me."
        },
        {
          kind: "outcome",
          title: "Outcome",
          text: "**20,000+** people walked through a fest that looked like one thing, everywhere. Hoodies and tees went free to the people who worked it; books, pens, diaries and bottles went to faculty, staff and 20+ guests."
        }
      ]
    },

    /* ---------- 04 GREEN: Interfaces ---------- */
    {
      id: "interfaces",
      label: "Interfaces",
      tip: "Interfaces (UI/UX)",
      color: "#14a04f",
      kicker: "Interfaces",
      heading: "UI/UX work.",
      projects: [
        {
          name: "Manasparsh",
          meta: "TF25 Designathon · 12 hours · 2nd of 8 teams",
          pitch: "A digital sanctuary for well-being: log in, write, record your mood, listen to music, keep a diary. Judged by two designers from the Nagpur Design Club.",
          role: [
            "Part of the wireframes and the prototype",
            "Opened the pitch: why this project",
            "Built the **Music** tab: a dot focuses for about 2 seconds, then expands into a circular album cover and plays calm music (Figma animation)"
          ],
          process: ["Personas", "10-heuristic evaluation", "Testing within the team throughout"],
          images: [
            { src: "images/web/ms-title.webp", caption: "Manasparsh" },
            { src: "images/web/ms-persona.webp", caption: "User persona" },
            { src: "images/web/ms-lowfi.webp", caption: "Low-fi flow" },
            { src: "images/web/ms-system.webp", caption: "Design system" },
            { src: "images/web/ms-pages.webp", caption: "Pages" },
            { src: "images/web/ms-music.webp", caption: "Music tab animation (my part)" },
            { src: "images/web/ms-hifi.webp", caption: "High-fidelity screens" }
          ]
        },
        {
          name: "Gaming hub",
          meta: "HCI course project",
          pitch: "One stop for gamers: news, streams, upcoming games, price tracking across Epic and Steam, GPU and PC builds, community chat.",
          role: ["Figma prototype", "Usability tests", "Live HTML prototype"],
          process: [],
          images: []
        }
      ],
      cooking: "More UI/UX case studies"
    },

    /* ---------- 05 BLUE: Leadership ---------- */
    {
      id: "leadership",
      label: "Leadership",
      tip: "Leadership",
      color: "#1f5fe0",
      kicker: "Leadership",
      heading: "I lead design teams, and I run the room.",
      roles: [
        {
          when: "Aug–Oct 2025",
          role: "Design Director",
          org: "TantraFiesta 2025",
          text: "Led 2 co-leads and 12 junior designers under a supervisor. Single point of contact for 8+ teams. 20+ assets in 30 days for 20,000+ footfall.",
          link: { label: "Read the case study", to: "tantrafiesta" },
          insta: { label: "@tantrafiesta", url: "https://www.instagram.com/tantrafiesta/" }
        },
        {
          when: "Nov 2024–Jan 2025 · Dec 2025",
          role: "Design Team Lead, then Design Mentor",
          org: "Kshitij, IIIT Nagpur",
          text: "My first time leading a design team, alongside the main lead: social media and coordinating with other teams. The merchandise was the best of it. Came back a year later as a mentor.",
          images: [{ src: "images/web/ks-posts.webp", caption: "Kshitij 2025 social media" }],
          insta: { label: "@kshitij.iiitn", url: "https://www.instagram.com/kshitij.iiitn/" }
        },
        {
          when: "Jan 2026",
          role: "Organiser and host, Rebranding Wars",
          org: "E-Summit 2026, E-Cell",
          text: "Organised with a 5-member team: an 8-hour, fast-paced design hackathon for 12 teams of 3–5 via Unstop. Wrote the problem statements, brought in 2 judges from the Nagpur Design Club, evaluated the designs and felicitated the judges.",
          images: [
            { src: "images/web/rw-group.webp", caption: "Participants" },
            { src: "images/web/rw-judges.webp", caption: "With the judges" },
            { src: "images/web/rw-brief.webp", caption: "A problem statement I wrote" },
            { src: "images/web/rw-sub1.webp", caption: "A team's submission" }
          ],
          insta: { label: "@ecell_iiitn", url: "https://www.instagram.com/ecell_iiitn/" }
        }
      ]
    },

    /* ---------- 06 VIOLET: Contact ---------- */
    {
      id: "contact",
      label: "Contact",
      tip: "Contact",
      color: "#8a2be2",
      kicker: "Contact",
      heading: "Let's make something people keep.",
      text: "Open to design and UI/UX internships. The fastest way to reach me is email.",
      links: [
        { label: "Email", value: "tarun220505@gmail.com", url: "mailto:tarun220505@gmail.com" },
        { label: "LinkedIn", value: "linkedin.com/in/fasterflash", url: "https://www.linkedin.com/in/fasterflash" },
        { label: "GitHub", value: "github.com/FasterFlash", url: "https://github.com/FasterFlash" }

      ],
      cross: { text: "Prefer pipelines to posters? See the Data side", url: "#about" },
      footer: "Designed and built by Tarun Challa. Paper, scissors, Figma."
    }
  ]
};
