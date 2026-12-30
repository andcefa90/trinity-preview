/*
 * Content payload. In WordPress this object is emitted by the theme
 * (wp_localize_script / REST) from the Business Lines + Site Settings pages.
 * Nothing below is hardcoded in the experience itself.
 *
 * The mother page only introduces Trinity and routes to each business line.
 * Imagery marked PLACEHOLDER is Unsplash until Trinity's own photography lands.
 */
window.TRINITY = {
  settings: {
    ga4: '',          // e.g. G-XXXXXXX  — configured in Site Settings
    gtm: '',          // e.g. GTM-XXXXXX
    metaPixel: '',
    email: 'info@trinitymasterbuilders.com',
    license: 'CA License #1094798', // Cali Scaping's CSLB license, as published on caliscaping.com
    phone: '925-381-1815',
  },

  hero: { image: 'assets/img/hero.jpg', alt: 'Garden path at dusk leading to a lit stone-wall patio under a cedar pergola' }, // Trinity project

  // Our story — Trinity's own copy, one beat per scroll step.
  // `chapter` indexes story.chapters; body may use <b> for emphasis; the last beat closes on the Trinity mark.
  story: {
    intro: { image: 'assets/img/scaping-hillside-dusk.jpg', tagline: 'Behind every project we build' }, // Hillside Splendor by Cali Scaping (the old deck photo showed a ladder)
    chapters: [
      { logos: ['tmb'], name: 'Trinity Master Builders' },
      { logos: ['scaping'], name: 'Cali Scaping' },
      { logos: ['home', 'water'], name: 'Cali Home Improvements & Cali WaterScapes' },
      { logos: ['tmb'], name: 'Trinity Master Builders' },
    ],
    // `images` stays empty until the client delivers the photos; a beat without photos uses the text layout
    beats: [
      { chapter: 0, title: 'Built from the Ground\u00a0Up\u2060\u2014<wbr>Literally.',
        body: ['What started as a passion for transforming outdoor spaces evolved into <b>a full-service building group,</b> shaped by <b>our clients\u2019 trust</b> and backed by <b>years of licensed craftsmanship.</b>'],
        images: [] },
      { chapter: 1, title: 'Mastering the Outdoors with Cali Scaping',
        body: ['Every great home starts with the land it sits on. Trinity Master Builders began with <b>Cali Scaping,</b> born from a clear mission: to bring <b>architectural precision, honest work, and lasting beauty</b> to outdoor living spaces across the Bay Area. Project by project, yard by yard, we earned our reputation\u2014<b>and even state recognition</b>\u2014by treating every property as if it were our own.'],
        images: [] },
      { chapter: 1, title: 'When Clients Asked for More, We Prepared to Deliver It Right',
        body: ['As our outdoor projects grew, a pattern emerged. Homeowners who trusted us with their landscapes began asking the same question: <b>\u201cCan you also remodel our kitchen? Can you build our addition? Can you handle the inside of our home with this same level of care?\u201d</b>',
          'The demand was there, but <b>we refused to rush.</b> Taking a home from the exterior to full structural remodeling requires more than good intentions\u2014it demands <b>specialized licensing, deeper technical mastery, and proven field experience.</b> We took the time to earn our advanced contractor credentials and build upon the solid foundation <b>Cali Scaping</b> had established.'],
        images: [] },
      { chapter: 2, title: 'Expanding the Craft',
        body: ['Once the experience and licensing were firmly in place, <b>Cali Home Improvements</b> was born\u2014bringing our signature craftsmanship indoors for full-home renovations, structural additions, and custom interiors. Alongside <b>Cali WaterScapes,</b> dedicated to bespoke water features and aquatic architecture, our companies naturally converged under one roof: <b>Trinity Master Builders.</b>'],
        images: [] },
      { chapter: 3, title: 'One Vision, Total Accountability', mark: true,
        body: ['Today, Trinity Master Builders unites <b>three specialized divisions under a single standard of excellence.</b> Whether we are reimagining your backyard, engineering a custom water feature, or remodeling your entire home, you aren\u2019t just hiring a contractor\u2014<b>you are partnering with a team that earned its place, license by license, project by project.</b>'] },
    ],
  },

  // The photograph each page opens with (Trinity's own projects) — replace as new photography arrives
  pages: {
    'our-story': { image: 'assets/img/scaping-hillside-hd.webp' },
    'johan-portrait': { image: 'assets/img/story/johan-overlook.jpg' }, // the client's full-length portrait (Dec 30)
    'our-brands': { image: 'assets/img/hero.jpg' },
    'journal': { image: 'assets/img/scaping-hillside-hd.webp' },
    'start-a-project': { image: 'assets/img/hero.jpg' },
  },

  // Selected projects — Trinity's own photography, newest first. `division` picks the label and the services page.
  // The story/* crops come from Trinity's Instagram until the original files arrive.
  projects: [
    { division: 'scaping', src: 'assets/img/scaping-hillside-hd.webp', alt: 'Lit garden with a stone fountain under oak trees — Hillside Splendor by Cali Scaping' },
    { division: 'home', src: 'assets/img/home-kitchen.jpg', alt: 'Remodeled kitchen with warm under-cabinet lighting' },
    { division: 'scaping', src: 'assets/img/story/story-house.jpg', alt: 'Terraced hillside garden with flagstone paths and a horizontal cedar fence' },
    { division: 'home', src: 'assets/img/story/story-bath.jpg', alt: 'Remodeled bathroom with backlit vanity mirror and veined stone walls' },
    { division: 'scaping', src: 'assets/img/story/story-garden.jpg', alt: 'Drought-tolerant garden with a stepping-stone path and flowering lilac' },
    { division: 'home', src: 'assets/img/story/story-kitchen-2.jpg', alt: 'Open kitchen with a waterfall island and glass pantry' },
    { division: 'scaping', src: 'assets/img/story/story-stone.jpg', alt: 'Standing stone in a river-rock garden bed' },
    { division: 'home', src: 'assets/img/story/story-kitchen.jpg', alt: 'Kitchen with warm cove lighting and stainless appliances' },
  ],

  // Journal — SAMPLE entries (published: false) that show the layout until real articles are written.
  // In WordPress these become Posts; nothing here is a real article yet.
  journal: [
    { slug: 'designing-outdoor-rooms', published: false, category: 'Landscape design', date: '2026-12-01', image: 'assets/img/scaping-hillside-hd.webp',
      title: 'Sample article — designing an outdoor room',
      intro: 'Placeholder introduction. This sample shows how a landscape design article will look in the journal.',
      body: ['Placeholder body copy. Trinity will replace this sample with a real article before the journal is published.', 'Articles can mix paragraphs, photography and pull quotes in the same editorial layout used across the site.'] },
    { slug: 'kitchen-remodel-notes', published: false, category: 'Home improvements', date: '2026-11-18', image: 'assets/img/home-kitchen.jpg',
      title: 'Sample article — notes from a kitchen remodel',
      intro: 'Placeholder introduction. This sample shows how a home improvement article will look in the journal.',
      body: ['Placeholder body copy. Trinity will replace this sample with a real article before the journal is published.'] },
    { slug: 'water-as-architecture', published: false, category: 'Water features', date: '2026-11-04', image: 'assets/img/water.jpg',
      title: 'Sample article — water as architecture',
      intro: 'Placeholder introduction. This sample shows how a water feature article will look in the journal.',
      body: ['Placeholder body copy. Trinity will replace this sample with a real article before the journal is published.'] },
    { slug: 'from-land-to-last-room', published: false, category: 'Construction insights', date: '2026-10-21', image: 'assets/img/hero.jpg',
      title: 'Sample article — from the land to the last room',
      intro: 'Placeholder introduction. This sample shows how a construction insights article will look in the journal.',
      body: ['Placeholder body copy. Trinity will replace this sample with a real article before the journal is published.'] },
  ],

  // Options the client is choosing between. The preview shows each one with ?pools=… or ?scaping=… in the address;
  // once chosen, the winner goes into services and this block can go.
  options: {
    pools: { natural: 'Natural Pools', bio: 'Bio Pools', ponds: 'Natural Swimming Ponds' },
    scaping: {
      windsor: { src: 'assets/img/options/windsor-garden.webp', alt: 'Stone path through a flowering garden at dusk — Windsor Garden by Cali Scaping' },
      elegance: { src: 'assets/img/options/elements-of-elegance.webp', alt: 'Lawn, pergola and paved terrace around a hillside home — Elements of Elegance by Cali Scaping' },
      hillside: { src: 'assets/img/options/hillside-splendor.webp', alt: 'Lit garden with a stone fountain under oak trees — Hillside Splendor by Cali Scaping' },
      deck: { src: 'assets/img/options/deck-ia.webp', alt: 'Cedar deck over a planted garden with flagstone paths, a fire pit and an outdoor kitchen by Cali Scaping' },
    },
  },

  services: {
    scaping: {
      name: 'Cali Scaping', numeral: 'I', status: 'active',
      line: 'Landscape Design & Outdoor Living',
      statement: 'Award-winning landscape design — outdoor rooms composed, built and lit as one.',
      url: 'https://caliscaping.com/', domain: 'caliscaping.com',
      // Cali Scaping's own project photography
      image: { src: 'assets/img/scaping-hillside-hd.webp', alt: 'Lit garden with a stone fountain under oak trees — Hillside Splendor by Cali Scaping' }, // client (Dec 30): the retouched deck looked AI, so a real project instead
      copy: { badge: '', kicker: 'Professional Landscaping', title: 'Designed to inspire. Built to last.', status: '', cta: 'Enter Cali Scaping' },
      vision: ['Hardscape', 'Masonry', 'Retaining Walls', 'Carpentry', 'Outdoor Kitchens'],
    },
    home: {
      name: 'Cali Home Improvements', numeral: 'II', status: 'active',
      line: 'Home Remodeling & Improvements',
      statement: 'Premium kitchen, bath and interior renovations — every room considered, every finish intentional.',
      url: 'https://calihomeimprovements.com/', domain: 'calihomeimprovements.com',
      image: { src: 'assets/img/home-kitchen.jpg', alt: 'Remodeled kitchen with warm under-cabinet lighting' }, // Cali Home Improvements project
      copy: { badge: '', kicker: 'Interior Remodeling Services', title: 'Designed with vision. Built with precision.', status: '', cta: 'Enter Cali Home' },
      vision: ['Kitchens', 'Bathrooms', 'Interiors', 'Whole-home remodels'],
    },
    water: {
      name: 'Cali WaterScapes', numeral: 'III',
      label: 'Waters', // the word beside Landscape and Home on the home page (client, Dec 30: Waters, not Natural Pools)
      status: 'coming_soon', // 'coming_soon' | 'active'  ← switch in WordPress
      line: 'Living Waterscapes & Pools',
      url: '', domain: '', // set when the site launches
      image: { src: 'assets/img/water.jpg', alt: 'Courtyard pool glowing at night' }, // PLACEHOLDER
      copy: {
        coming_soon: { badge: 'Coming in 2028', kicker: 'Living Waterscapes & Pools', title: 'Designed with nature. Built for life.', status: '', cta: 'Be the first to know' },
        active: { badge: '', kicker: 'Living Waterscapes & Pools', title: 'Designed with nature. Built for life.', status: '', cta: 'Enter Cali WaterScapes' },
      },
      vision: ['Custom swimming ponds', 'Pools', 'Fire + water'],
    },
  },
};

// Our story and Why Trinity live in the journal now (client: fewer tabs, Why Trinity becomes a blog).
// Both are Trinity's own copy; the story article is built from the story beats so the words stay in one place.
// No dates are set: the client has not dated these pieces.
TRINITY.journal.unshift(
  { slug: 'our-story', published: true, category: 'Our story', image: 'assets/img/scaping-hillside-dusk.jpg',
    title: 'Built from the ground up—literally.',
    intro: 'What started as a passion for transforming outdoor spaces evolved into a full-service building group, shaped by our clients’ trust and backed by years of licensed craftsmanship.',
    // the last beat's title was a second slogan; the site keeps one (One vision — one complete transformation)
    body: TRINITY.story.beats.slice(1).flatMap((b) => [{ h: b.mark ? 'One team for the whole property' : b.title }, ...b.body]) },
  { slug: 'why-trinity', published: true, category: 'Why Trinity', image: 'assets/img/home-kitchen.jpg',
    title: 'Why Trinity',
    intro: 'Today, Trinity Master Builders unites three specialized divisions under a single standard of excellence.',
    body: [
      { h: 'One team, three specialized divisions' },
      'Landscape, home and waters each have their own specialists—<b>Cali Scaping, Cali Home Improvements and Cali WaterScapes</b>—under one roof and one standard of excellence.',
      { h: 'Licensed, not rushed' },
      'When clients asked us to take their homes inside, the demand was there, but <b>we refused to rush.</b> Full structural remodeling demands specialized licensing, deeper technical mastery and proven field experience—so we earned our advanced contractor credentials first.',
      { h: 'From the land to the last room' },
      'Every great home starts with the land it sits on. We began outdoors and grew inward, so <b>one team can carry your property</b> from the backyard to full-home renovations, structural additions and custom interiors.',
      { h: 'Precision, honesty, lasting beauty' },
      'Our mission has been clear from the start: to bring <b>architectural precision, honest work and lasting beauty</b> to living spaces across the Bay Area.',
      { h: 'A reputation earned yard by yard' },
      'Project by project, yard by yard, we earned our reputation—<b>and even state recognition</b>—by treating every property as if it were our own.',
      { h: 'The difference' },
      'You aren’t just hiring a contractor—<b>you are partnering with a team that earned its place, license by license, project by project.</b>',
    ] },
);
