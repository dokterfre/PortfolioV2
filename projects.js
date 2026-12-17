/* ------------------------------------------------------------------
   ALL CONTENT LIVES HERE. Add a project = copy a block, change it.

   slug     the link: yoursite.com/#work-<slug>
   title    name on the tile
   service  small text next to the title
   tags     filters: Branding, Motion, Content, Digital
   home     true = shown on the homepage (in this order)
   cover    1 wide image, or 2 portrait/square images side by side
   rows     the project page, row by row: [file, width, height]
            images in one row always get the same height
   ------------------------------------------------------------------ */
const A = 'assets/';

window.PROJECTS = [
  {
    slug: 'vrt-sandbox', title: 'VRT Sandbox', service: 'Branding / AI imagery', tags: ['Branding'], home: true,
    text: 'House style guide made during my internship at VRT Sandbox: colour palette, themes, and a set of AI-generated images that carry the identity.',
    cover: [A + 'sand-thumb.png'],
    rows: [[[A + 'sand-thumb.png', 1280, 720]], [[A + 'sandbox1.png', 1648, 924], [A + 'sandbox2.png', 1644, 923]]]
  },
  {
    slug: 'kamado-bbq', title: 'Kamado BBQ', service: 'Motion / Social / Print', tags: ['Motion', 'Content'], home: true,
    text: 'Reels, seasonal campaigns, event promotion and a charcoal guide for a kamado and barbecue specialist.',
    cover: [A + 'IG Feed 45 — 1080×1350 —2.jpg', A + '10 jaar.mp4'],
    rows: [
      [[A + 'IG Feed 45 — 1080×1350 —2.jpg', 1080, 1350], [A + '10 jaar.mp4', 1080, 1080], [A + 'IG Feed 45 — 1080×1350 — 1.jpg', 1080, 1350]],
      [[A + 'Reels-Stories 4.mp4', 1080, 1920], [A + 'Reels-Stories_A Kamado World.mp4', 1080, 1920], [A + 'Reels-Stories 6.mp4', 1080, 1920], [A + 'Congrats Swiekes.png', 1080, 1080]],
      [[A + 'Kolenwijzer_V4.jpg', 2878, 1682]]
    ]
  },
  {
    slug: 'main-stage', title: 'Main Stage', service: 'Poster design', tags: ['Content'], home: true,
    text: 'Line-up posters for Zara Larsson and Tyler, the Creator. Each act gets its own lettering and its own way of breaking out of the frame.',
    cover: [A + 'zara.png', A + 'tyl.png'],
    rows: [[[A + 'zara.png', 1729, 2162], [A + 'tyl.png', 1729, 2162]]]
  },
  {
    slug: 'celibrilife', title: 'Celibrilife', service: 'Branding / Web / Packaging', tags: ['Branding', 'Digital'], home: true,
    text: 'Identity, website, app and packaging for a brand that makes it easier to talk about the end of life.',
    cover: [A + 'celebri2.jpg'],
    rows: [[[A + 'celebri2.jpg', 1584, 826]], [[A + 'celebri1.jpg', 1586, 830], [A + 'celebri3.jpg', 1590, 828]], [[A + 'celebri4.jpg', 1585, 819]]]
  },
  {
    slug: 'sporting-hasselt', title: 'Sporting Hasselt', service: 'Social / Art direction', tags: ['Content'], home: true,
    text: 'Matchday, half-time and throwback posts for the football club, built on one serif and the club colours.',
    cover: [A + 'Screenshot 2025-07-04 at 13.21.31.png', A + 'Screenshot 2025-07-04 at 13.31.21.png'],
    rows: [[[A + 'Screenshot 2025-07-04 at 13.21.31.png', 1516, 1512], [A + 'Screenshot 2025-07-04 at 13.31.21.png', 1468, 1474], [A + 'Screenshot 2025-07-04 at 12.25.51.png', 1024, 1018]]]
  },
  {
    slug: 'artist-stories', title: 'Artist Stories', service: 'Web design / Editorial', tags: ['Digital', 'Content'], home: true,
    text: 'Opening screens for long reads about Tyla, Bad Bunny and Dikke. Three artists, three layouts.',
    cover: [A + 'tyla.png'],
    rows: [[[A + 'tyla.png', 3976, 2827]], [[A + 'badb.png', 3976, 2827], [A + 'dikke2.png', 3976, 2827]]]
  },
  {
    slug: 'dr-fre', title: 'Dr. Fre', service: 'Branding / Print', tags: ['Branding'],
    text: 'My own identity as a DJ and designer, from the logo to a résumé that comes as a CD with a booklet.',
    cover: [A + 'blucd.png'],
    rows: [[[A + 'blucd.png', 1920, 1080]], [[A + 'doc.png', 1059, 1063], [A + 'Asset 1@2x_optimized__optimized_.png', 231, 231]]]
  },
  {
    slug: 'renmans', title: 'Renmans', service: 'Motion / Newsletter', tags: ['Motion', 'Content'],
    text: 'Animated social ads and a weekly speciality newsletter for the butcher chain.',
    cover: [A + 'Il va faire chaud_BENL.mp4', A + 'STORY_Zonnige dagen_Test_02.mp4'],
    rows: [[[A + 'Il va faire chaud_BENL.mp4', 1080, 1080], [A + 'STORY_Zonnige dagen_Test_02.mp4', 1080, 1920], [A + 'NEWSLETTER_BE_NL 2.jpg', 640, 2359]]]
  },
  {
    slug: 'stylo', title: 'Stylo', service: 'Product concept / App design', tags: ['Branding', 'Digital'],
    text: 'An interactive pen that sends what you draw on paper to your phone. Concept, logo and the full onboarding flow of the app.',
    cover: [A + 'stylo3.png'],
    rows: [[[A + 'stylo1.png', 1318, 736]], [[A + 'stylo3.png', 1459, 1173]]]
  },
  {
    slug: 'tiny-house', title: 'Tiny House', service: 'Branding / Packaging', tags: ['Branding', 'Content'],
    text: 'Logo, starter kit packaging, outdoor and online ads for an ecological way of living.',
    cover: [A + 'p4.png'],
    rows: [[[A + 'p4.png', 1728, 1240]], [[A + 'tinyhouse5.png', 1212, 1021], [A + 'tinyhouse7.png', 685, 771], [A + 'tinyhouse9.png', 1536, 1256]]]
  },
  {
    slug: 'flame-and-flavor', title: 'Flame & Flavor', service: 'Social / Motion', tags: ['Content', 'Motion'],
    text: 'Recipe posts and reels made to be saved for later.',
    cover: [A + 'IG Feed – 1.jpg', A + 'IG Feed 2.mp4'],
    rows: [[[A + 'IG Feed – 1.jpg', 1080, 1350], [A + 'IG Feed 2.mp4', 1080, 1350]]]
  },
  {
    slug: 'het-kippetje', title: 'Het Kippetje', service: 'Campaign / Motion', tags: ['Content', 'Motion'],
    text: 'One promotion, rolled out over the in-store screen, social posts and video.',
    cover: [A + 'Winkelscherm.jpg'],
    rows: [[[A + 'Winkelscherm.jpg', 1920, 1080]], [[A + 'Web 1920 – 8.png', 1080, 1080], [A + 'FB square – 2.jpg', 1080, 1080], [A + 'Post.mp4', 1080, 1080]]]
  },
  {
    slug: 'matekes', title: 'Vooruit ‘Matekes’', service: 'Social campaign', tags: ['Content'],
    text: 'Campaign posts for De Warmste Week, about children and young people without a home.',
    cover: [A + 'Instagrampostvoor1.png', A + 'Instagrampostvoor3.png'],
    rows: [[[A + 'Instagrampostvoor1.png', 1080, 1350], [A + 'Instagrampostvoor2.png', 1080, 1350], [A + 'Instagrampostvoor3.png', 1080, 1350]]]
  },
  {
    slug: 'duivel-stube', title: 'Duivel Stube', service: 'Event artwork', tags: ['Branding'],
    text: 'Event artwork for a night on 31 October.',
    cover: [A + 'duivel.png'],
    rows: [[[A + 'duivel.png', 1152, 598]]]
  },
  {
    slug: 'libre-21', title: 'Bar Libre 21', service: 'Menu design', tags: ['Branding'],
    text: 'Cocktail menu: cover and drinks pages.',
    cover: [A + 'Libre21_Menu_V1.jpg', A + 'Libre21_Menu_V3.jpg'],
    rows: [[[A + 'Libre21_Menu_V1.jpg', 595, 841], [A + 'Libre21_Menu_V2.jpg', 595, 841], [A + 'Libre21_Menu_V3.jpg', 595, 841]]]
  },
  {
    slug: 'kronolith', title: 'Kronolith', service: 'Product concept', tags: ['Branding'],
    text: 'A wall-mounted digital clock with one control: the rim. First drafts were made in Midjourney.',
    cover: [A + 'krono.png'],
    rows: [[[A + 'krono.png', 1582, 883]]]
  },
  {
    slug: 'gijsens', title: 'Gijsens', service: 'Motion', tags: ['Motion'],
    text: 'Animated social ad for a two-day sale.',
    cover: [A + 'Gijs.mp4'],
    rows: [[[A + 'Gijs.mp4', 1080, 1080]]]
  },
  {
    slug: 'photography', title: 'Photography', service: 'Personal', tags: [],
    text: 'Photos, taken and found.',
    cover: [A + 'roof.jpg', A + 'intr.jpg'],
    rows: [[[A + 'roof.jpg', 1536, 2048], [A + 'intr.jpg', 1536, 2048], [A + 'papa.jpeg', 1440, 1440]]]
  }
];

/* Tip: export the .wav files as .mp3 (320 kbps) and change the names here. */
window.TRACKS = [
  { title: 'Five for the Wives', role: 'Recording / Mix / Master', text: 'Recorded with the band at Trypoul studio, then mixed and mastered.', time: '5:13', cover: A + 'elene.png', src: A + 'audio/FiveForTheWivesFredericSteegmans.wav' },
  { title: 'The Less I Know the Better (remix)', role: 'Production', text: 'A remix to try out electronic production techniques.', time: '4:08', cover: A + 'Trypoul.png', src: A + 'audio/FredericSteegmansEMPOpdrachtV1.wav' },
  { title: 'Hiphop Mix', role: 'Production / Mix', text: 'Beats and flows, mixed for energy.', time: '3:24', cover: A + 'asbak.png', src: A + 'audio/FredericSteegmansHiphop.wav' },
  { title: 'Shella Verse Mashup', role: 'DJ edit', text: 'A mashup I made for my DJ sets.', time: '3:24', cover: A + 'gradje.png', src: A + 'audio/Reload that.wav' },
  { title: 'Sevn Alias – Kifesh Mashup', role: 'DJ edit', text: 'A mashup I use in my DJ sets.', time: '5:41', cover: A + 'frr.png', src: A + 'audio/Hoezo.wav' }
];
