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
    email: 'hello@trinitymasterbuilders.com',
    phone: '925-381-1815',
  },

  hero: { image: 'assets/img/hero.jpg', alt: 'Garden path at dusk leading to a lit stone-wall patio under a cedar pergola' }, // Trinity project

  // Our story — Trinity's own copy, one beat per scroll step.
  // `chapter` indexes story.chapters; body may use <b> for emphasis; the last beat closes on the Trinity mark.
  story: {
    intro: { image: 'assets/img/story/story-founder.jpg', tagline: 'Behind every project we build' },
    chapters: [
      { logos: ['tmb'], name: 'Trinity Master Builders' },
      { logos: ['scaping'], name: 'Cali Scaping' },
      { logos: ['home', 'water'], name: 'Cali Home Improvements & Cali WaterScapes' },
      { logos: ['tmb'], name: 'Trinity Master Builders' },
    ],
    // `images` stays empty until the client delivers the photos; a beat without photos uses the text layout
    beats: [
      { chapter: 0, kicker: 'Our beginning', title: 'Built from the Ground\u00a0Up\u2060\u2014<wbr>Literally.',
        body: ['What started as a passion for transforming outdoor spaces evolved into <b>a full-service building group,</b> shaped by <b>our clients\u2019 trust</b> and backed by <b>years of licensed craftsmanship.</b>'],
        images: [] },
      { chapter: 1, kicker: 'Chapter 1', title: 'Mastering the Outdoors with Cali Scaping',
        body: ['Every great home starts with the land it sits on. Trinity Master Builders began with <b>Cali Scaping,</b> born from a clear mission: to bring <b>architectural precision, honest work, and lasting beauty</b> to outdoor living spaces across the Bay Area. Project by project, yard by yard, we earned our reputation\u2014<b>and even state recognition</b>\u2014by treating every property as if it were our own.'],
        images: [] },
      { chapter: 1, kicker: 'Chapter 2', title: 'When Clients Asked for More, We Prepared to Deliver It Right',
        body: ['As our outdoor projects grew, a pattern emerged. Homeowners who trusted us with their landscapes began asking the same question: <b>\u201cCan you also remodel our kitchen? Can you build our addition? Can you handle the inside of our home with this same level of care?\u201d</b>',
          'The demand was there, but <b>we refused to rush.</b> Taking a home from the exterior to full structural remodeling requires more than good intentions\u2014it demands <b>specialized licensing, deeper technical mastery, and proven field experience.</b> We took the time to earn our advanced contractor credentials and build upon the solid foundation <b>Cali Scaping</b> had established.'],
        images: [] },
      { chapter: 2, kicker: 'Chapter 3', title: 'Expanding the Craft',
        body: ['Once the experience and licensing were firmly in place, <b>Cali Home Improvements</b> was born\u2014bringing our signature craftsmanship indoors for full-home renovations, structural additions, and custom interiors. Alongside <b>Cali WaterScapes,</b> dedicated to bespoke water features and aquatic architecture, our companies naturally converged under one roof: <b>Trinity Master Builders.</b>'],
        images: [] },
      { chapter: 3, kicker: 'Today', title: 'One Vision, Total Accountability', mark: true,
        body: ['Today, Trinity Master Builders unites <b>three specialized divisions under a single standard of excellence.</b> Whether we are reimagining your backyard, engineering a custom water feature, or remodeling your entire home, you aren\u2019t just hiring a contractor\u2014<b>you are partnering with a team that earned its place, license by license, project by project.</b>'] },
    ],
  },

  services: {
    scaping: {
      name: 'Cali Scaping', numeral: 'I', status: 'active',
      line: 'Landscape Design & Outdoor Living',
      statement: 'Award-winning landscape design — outdoor rooms composed, built and lit as one.',
      url: 'https://caliscaping.com/', domain: 'caliscaping.com',
      // Cali Scaping's own project photography
      image: { src: 'assets/img/scaping.webp', alt: 'Cedar deck opening onto a stone-path garden with outdoor kitchen and fire pit' },
      copy: { badge: '', kicker: 'Professional Landscaping', title: 'Designed to inspire. Built to last.', status: 'Now building', cta: 'Enter Cali Scaping' },
      vision: ['Landscape design', 'Outdoor kitchens', 'Hardscape + stone', 'Garden lighting'],
    },
    home: {
      name: 'Cali Home Improvements', numeral: 'II', status: 'active',
      line: 'Home Remodeling & Improvements',
      statement: 'Premium kitchen, bath and interior renovations — every room considered, every finish intentional.',
      url: 'https://calihomeimprovements.com/', domain: 'calihomeimprovements.com',
      image: { src: 'assets/img/home-kitchen.jpg', alt: 'Remodeled kitchen with warm under-cabinet lighting' }, // Cali Home Improvements project
      copy: { badge: '', kicker: 'Interior Remodeling Services', title: 'Designed with vision. Built with precision.', status: 'Now building', cta: 'Enter Cali Home' },
      vision: ['Kitchens', 'Bathrooms', 'Interiors', 'Whole-home remodels'],
    },
    water: {
      name: 'Cali WaterScapes', numeral: 'III',
      status: 'coming_soon', // 'coming_soon' | 'active'  ← switch in WordPress
      line: 'Custom Pools & Water Features',
      url: '', domain: '', // set when the site launches
      image: { src: 'assets/img/water.jpg', alt: 'Courtyard pool glowing at night' }, // PLACEHOLDER
      copy: {
        coming_soon: { badge: 'Coming soon', kicker: 'Custom Pools & Water Features', title: 'The future of outdoor living is coming.', status: 'Being drawn now', cta: 'Be the first to know' },
        active: { badge: '', kicker: 'Custom Pools & Water Features', title: 'Water, designed as architecture.', status: 'Now building', cta: 'Enter Cali WaterScapes' },
      },
      vision: ['Custom pools', 'Water features', 'Fire + water', 'Light after dark'],
    },
  },
};
