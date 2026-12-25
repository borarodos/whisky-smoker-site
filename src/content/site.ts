/**
 * All site copy lives here. Edit freely.
 * Anything starting with "TODO:" is rendered visibly on the page until it is filled in.
 */

export const site = {
  meta: {
    title: 'Handmade Whisky Smoker Kit in Walnut · Whisky Smoker Machine',
    description:
      'Handmade walnut whisky smoker kit with glass dome, torch and wood chips. Personalised with your name, made to order and shipped worldwide.',
    url: 'https://whiskysmokermachine.com',
  },

  nav: {
    cta: 'Request yours',
  },

  hero: {
    label: 'Premium Edition',
    line: 'Handmade in aged walnut. A few seconds of smoke, poured slowly under glass.',
    cta: 'Request yours',
  },

  manifesto: {
    label: 'Why smoke',
    // Each entry is one line of the large type block.
    lines: [
      'Smoke is the oldest seasoning there is.',
      'Under glass it settles into the whisky, adding wood, warmth and a longer, quieter finish.',
    ],
  },

  ritual: {
    label: 'The ritual',
    title: 'Six steps. Three minutes.',
    steps: [
      { n: 'I', title: 'Pour', text: 'Pour your whisky into the glass.', image: 'ritual-pour' },
      {
        n: 'II',
        title: 'Choose your aroma',
        text: 'Set the glass on the board, close the dome and fill the chamber with wood chips.',
        image: 'ritual-aroma',
      },
      { n: 'III', title: 'Light', text: 'Light the chips with the torch and switch on the fan.', image: 'ritual-light' },
      {
        n: 'IV',
        title: 'Smoke',
        text: 'A fan draws the smoke through a copper pipe and under the dome.',
        image: 'ritual-smoke',
      },
      {
        n: 'V',
        title: 'Rest',
        text: 'Let the dome rest over the glass.',
        image: 'ritual-rest',
      },
      { n: 'VI', title: 'Lift & serve', text: 'Lift the dome and serve.', image: 'ritual-lift' },
    ],
  },

  craft: {
    // Photo: src/assets/photos/craft.jpg (from Photos-Edited/proccess.jpg, see scripts/import-edited.mjs).
    title: 'Crafted by hand',
    text: 'Every body is shaped and finished by hand from aged solid walnut.',
  },

  machine: {
    label: 'Inside the machine',
    title: 'Quiet engineering, dressed in walnut.',
    specs: [
      { name: 'Fan', text: 'Draws the smoke from the chamber.' },
      { name: 'Copper pipe', text: 'Carries it under the glass dome.' },
      { name: '3700 mAh', text: 'Built-in rechargeable battery, made for long use.' },
      { name: 'USB-C', text: 'Charges with a single cable.' },
      { name: 'Aged solid walnut', text: 'The body, shaped and finished by hand.' },
    ],
  },

  film: {
    label: 'The film',
    title: 'From wood to smoke.',
    // Made by: FILM_IN=../Video/Whisky-Smoker.mov scripts/encode-film.sh 00:00:35
    src: '/video/film.mp4',
    soon: 'Coming soon',
  },

  case: {
    label: 'In the case',
    title: 'Everything, in one case.',
    items: [
      'Walnut smoker body with mechanism',
      'Glass dome',
      'Torch',
      'Three jars of wood chips',
      'Personal plate',
    ],
    note: 'A black carry case with the logo laser-engraved on the lid, foam-lined inside. T-shaped metal handles lift the mechanism out of its walnut housing.',
    gallery: [
      { image: 'case-closed', alt: 'The closed black carry case with the Whisky Smoker logo on the lid' },
      { image: 'case-board-detail', alt: 'The walnut smoker board with its T-shaped metal handles and the walnut plate engraved with initials in the lid' },
      { image: 'case-open-full', alt: 'The open carry case with the walnut smoker, glass dome, wood chip jars and the signed walnut plate' },
    ],
  },

  personal: {
    label: 'Made for one',
    title: 'Prepared in your name.',
    text: 'Personalisation is included in the price: your name on the outside of the case, and on the signed plate inside.',
    more: 'Additional design requests are welcome. We can produce custom designs; the extra fee depends on the design and is agreed with you personally.',
    captions: ['The lid', 'The plate'],
  },

  aromas: {
    label: 'The aromas',
    title: 'Choose three.',
    text: 'Each case comes with three jars of wood chips. You choose them from five.',
    list: [
      {
        n: 'I',
        wood: 'Cherry Wood',
        image: 'aroma-cherry-cinnamon',
        note: '& Cinnamon',
        text: 'Warm, subtly sweet and gently spiced. Adds depth and a comforting aromatic character to your drink.',
      },
      {
        n: 'II',
        wood: 'Cherry Wood',
        image: 'aroma-cherry-orange',
        note: '& Orange',
        text: 'Smooth, fruity and lightly citrusy. Creates a balanced aroma with a fresh, inviting finish.',
      },
      {
        n: 'III',
        wood: 'Apple Wood',
        image: 'aroma-apple-orange',
        note: '& Orange',
        text: 'Light, delicate and refreshing. Brings together soft fruity notes and a bright citrus touch.',
      },
      {
        n: 'IV',
        wood: 'Oak Wood',
        image: 'aroma-oak-orange',
        note: '& Orange',
        text: 'Rich, deep and distinctly woody. Balanced with fresh orange notes for a bold, layered aroma.',
      },
      {
        n: 'V',
        wood: 'Almond Wood',
        image: 'aroma-almond',
        note: 'Mild flavour',
        text: 'Soft, subtle and delicate. Offers a gentle smoky touch that allows the drink’s natural character to shine.',
      },
    ],
    // The wood chips, from the client's content document.
    source: {
      label: 'The wood',
      title: 'Naturally sourced. Thoughtfully crafted.',
      paragraphs: [
        'Our wood chips are proudly produced in Türkiye, following a carefully controlled, food-contact-conscious production process.',
        'No trees are cut for our production. We use only large branches collected during seasonal pruning, giving new purpose to wood that would otherwise go unused. These branches are naturally air-dried for approximately two years, allowing the wood to mature slowly without artificial drying methods.',
        'Once fully dried, the wood is carefully cleaned of bark and knots, which can compromise the quality and consistency of the final product. It is then precisely cut into chips and treated with ozone as part of our production process.',
        'Selected natural fruit ingredients are added to create distinctive aromatic profiles. Finally, each batch is packaged without direct hand contact.',
      ],
      close: 'No unnecessary harvesting. No artificial shortcuts. Just naturally matured wood, thoughtfully processed and prepared for a refined smoking experience.',
    },
  },

  order: {
    label: 'Request yours',
    title: 'Made to order.',
    // For now the form is the only way to order. When the online shop opens, add its link here.
    text: 'To order, fill in the request form. We will contact you personally to complete your order.',
    price: { from: 'From', value: '$1,000', note: 'USD' },
    delivery: { figure: '10–15', unit: 'days', text: 'Made and delivered.' },
    express: 'Express service: +10% on the price. Your smoker is ready for shipment within 2 business days.',
    shipping: [
      'Within Türkiye, shipping is included.',
      'Worldwide by UPS Express, 3–5 business days in addition to production time. Shipping is calculated separately, based on destination country.',
    ],
    specs: [
      { name: 'Smoker', value: '28 × 40 × 6 cm', sub: 'approx. 2 kg' },
      { name: 'Case', value: '63 × 33 × 13 cm', sub: '6–7 kg in total' },
    ],
    form: {
      // Web3Forms key for contact@whiskysmokermachine.com. Public by design: it only lets this form send to that inbox.
      accessKey: '408176e2-2bde-49aa-a48c-98ee7f126ec2',
      subject: 'New Whisky Smoker request',
      fields: {
        name: 'Full name',
        email: 'E-mail',
        phone: 'Phone',
        location: 'City / Country',
        plate: 'Name for the plate',
        plateHint: 'As it should appear on the plate inside the case.',
        aromas: 'Your three aromas',
        aromasHint: 'Choose exactly three.',
        express: 'Express delivery',
        expressHint: '+10%, ready to ship in 2 business days.',
        notes: 'Notes & special requests',
        notesOptional: 'Optional',
        notesHint: 'Special requests, custom design ideas or any question you have.',
        consent: 'I agree that my details are used to process this request, as described in the',
        consentLink: 'privacy notice',
      },
      submit: 'Send request',
      sending: 'Sending…',
      error: 'Something went wrong. Please try again, or write to us at contact@whiskysmokermachine.com.',
      thanks: {
        title: 'Thank you.',
        text: "Your request has been received. We'll be in touch personally.",
      },
    },
  },

  faq: {
    label: 'Questions',
    title: 'Before you ask.',
    // Each answer is a list of paragraphs.
    items: [
      {
        q: 'How is it charged?',
        a: [
          'A rechargeable battery is built in.',
          'For lasting performance, charge for 3 hours after every 50 smoking sessions.',
        ],
      },
      {
        q: 'How long does a charge last?',
        a: [
          'Built-in 3700 mAh rechargeable battery, made for long use.',
          'Charge it for 3 hours after every 50 smoking sessions to keep it at its best.',
        ],
      },
      {
        q: 'How do I clean it?',
        a: [
          'After every smoke, remove the burn filter from the fire chamber using the ash-collecting module, and empty the ash.',
          'After every smoke, run the fan empty for 5 seconds to clear any essence left in the copper pipe.',
          'After every 20 smokes, air out the glass dome.',
        ],
      },
      {
        q: 'Where do I get more wood chips?',
        a: [
          'Each jar holds enough chips for about 30 smokes, depending on how intensely you use it.',
          'Refills come in sets of three. To order, write to us at contact@whiskysmokermachine.com.',
        ],
      },
      {
        q: 'How long does delivery take?',
        a: [
          '10–15 days to make and deliver.',
          'Express service: +10% on the price. Your smoker is ready for shipment within 2 business days.',
        ],
      },
      {
        q: 'Do you ship abroad?',
        a: [
          'Yes, worldwide, by UPS Express. International delivery takes 3–5 business days, in addition to production time.',
          'Shipping cost is calculated by destination country. Within Türkiye, shipping is included.',
        ],
      },
      {
        q: 'Can it be personalised further?',
        a: [
          'Personalisation is included in the price: your name on the case (outside) and on the signed plate (inside).',
          'Additional design requests are welcome. We can produce custom designs; the extra fee depends on the design and is agreed with you personally.',
        ],
      },
      { q: 'Is there a warranty?', a: ['Yes. Your smoker carries a 6-month mechanical warranty.'] },
      {
        q: 'Anything I should know before using it?',
        a: [
          'This product works with an open flame. Handle it with care.',
          'For use by adults aged 18 and over only.',
          'Keep the product away from liquids during use.',
        ],
      },
    ] as { q: string; a: string[]; todo?: string }[],
  },

  // The owner’s handbook page (/handbook). Text from the client’s 12-page handbook.
  // Timing guide (seconds) from the handbook is intentionally left out: the site gives no timings and the handbook calls them preliminary.
  handbook: {
    meta: {
      title: 'The Owner’s Handbook · Whisky Smoker',
      description:
        'The Art of Smoke: know your Whisky Smoker, the six-step ritual, care and safety, the wood chips and which drinks they pair with.',
    },
    hero: {
      label: 'Premium Edition',
      title: 'The Art of Smoke',
      sub: 'The owner’s handbook',
      line: 'Handmade in aged walnut.',
    },
    index: [
      { n: 'I', id: 'machine', label: 'The machine' },
      { n: 'II', id: 'ritual', label: 'The ritual' },
      { n: 'III', id: 'wood', label: 'The wood chips' },
      { n: 'IV', id: 'pairings', label: 'Pairings' },
    ],

    machine: {
      label: 'I · The machine',
      title: 'Know your machine.',
      alt: 'Pencil illustration of the walnut smoker with its glass dome, T-shaped handles and dimensions: 28 cm wide, 40 cm long, 6 cm high',
      plateAlt:
        'Annotated illustration of the Whisky Smoker: fan activation button, wood chip filter, smoke outlet, USB-C port, ash collector, glass dome, metal handles and solid walnut housing',
      specs: [
        { name: 'Smoker', value: '28 × 40 × 6 cm', sub: '11.0 × 15.7 × 2.4 in · approx. 2 kg' },
        { name: 'Case', value: '63 × 33 × 13 cm', sub: '6–7 kg in total' },
      ],
      partsTitle: 'The parts',
      parts: [
        { n: '01', name: 'Fan activation button', text: 'Starts the internal fan to transfer the smoke into the dome.' },
        {
          n: '02',
          name: 'Wood chip filter (burn filter)',
          text: 'The removable perforated filter where the wood chips are placed and ignited with a torch.',
        },
        {
          n: '03',
          name: 'Smoke outlet',
          text: 'Four small holes inside the glass dome, arranged as two side-by-side pairs near the right side, releasing smoke into the dome.',
        },
        { n: '04', name: 'USB-C charging port', text: 'For convenient recharging.' },
        { n: '05', name: 'Ash collector', text: 'A dedicated unit used to collect the ash after smoking.' },
        { n: '06', name: 'Glass dome', text: 'Captures and infuses the smoke into your drink.' },
        { n: '07', name: 'Metal handles', text: 'T-shaped metal handles for a secure and balanced lift.' },
        { n: '08', name: 'Solid walnut housing', text: 'Crafted from naturally aged solid walnut.' },
      ],
      insideTitle: 'Inside the machine',
      inside: ['5015 fan', 'Copper smoke pipe', '3700 mAh rechargeable battery', 'USB-C charging port'],
      insideNote: 'The T-shaped handles lift the mechanism from its walnut housing.',
      setTitle: 'Your set',
      setNote: 'Crafted by hand. Prepared for you.',
      set: [
        'Walnut smoker with mechanism',
        'Glass dome',
        'Torch',
        'Three selected wood-chip jars',
        'Personalised plate',
        'Ash collector',
        'Black protective case',
      ],
    },

    ritual: {
      label: 'II · The ritual',
      title: 'Six steps. One smoking experience.',
      steps: [
        { n: '01', title: 'Pour', text: 'Prepare your drink and place the glass on the board.', image: 'ritual-pour', alt: 'Whisky being poured into the glass' },
        {
          n: '02',
          title: 'Choose',
          text: 'Cover the glass with the dome. Place a small amount of suitable wood chips in the burn filter.',
          image: 'ritual-aroma',
          alt: 'Wood chips being placed in the burn filter',
        },
        { n: '03', title: 'Ignite', text: 'Use a culinary torch to ignite the chips until they smoulder.', image: 'ritual-light', alt: 'The chips being lit with a torch' },
        {
          n: '04',
          title: 'Transfer',
          text: 'Activate the fan to move smoke through the copper pipe into the dome.',
          image: 'ritual-smoke',
          alt: 'Smoke moving into the glass dome',
        },
        {
          n: '05',
          title: 'Infuse',
          text: 'Switch off the fan once the dome fills. Allow the aroma to develop.',
          image: 'ritual-rest',
          alt: 'The dome resting over the glass, filled with smoke',
        },
        { n: '06', title: 'Lift & serve', text: 'Lift the dome carefully and serve.', image: 'ritual-lift', alt: 'The dome being lifted from the glass' },
      ],
      care: {
        title: 'Care & safety',
        sub: 'Care for the craft.',
        items: [
          {
            h: 'After every use',
            p: 'Allow the filter and ash to cool fully. Remove the burn filter using the separate ash collector and empty the ash. Run the fan empty for 5 seconds to clear residual smoke from the copper pipe.',
          },
          { h: 'Every 20 sessions', p: 'Air out the glass dome.' },
          { h: 'Every 50 sessions', p: 'The manufacturer recommends charging for 3 hours via USB-C.' },
          { h: 'Wood chips', p: 'Use only suitable untreated natural wood chips. Never use painted, varnished, chemically treated or resinous wood.' },
        ],
        safety: {
          h: 'Safe operation',
          p: 'Adults aged 18 and over only. Use in a well-ventilated area, on a stable surface. Keep the flame and hot chamber away from flammable materials and keep the device away from liquids. Do not handle hot parts or leave a flame unattended.',
        },
      },
    },

    wood: {
      label: 'III · The wood chips',
      title: 'Every wood tells a different story.',
      text: 'Discover the character of each wood.',
      signatureLabel: 'Signature',
      items: [
        {
          n: 'I',
          wood: 'Cherry Wood',
          note: '& Cinnamon',
          image: 'aroma-cherry-cinnamon',
          text: 'Warm, fruity and gently spiced. Subtly sweet, with cinnamon character.',
          signature: 'Bourbon Old Fashioned',
          drinks: 'Bourbon, Tennessee Whiskey, Irish Whiskey, Rye Whiskey, Speyside Scotch',
          cocktails: 'Old Fashioned, Manhattan, Whiskey Sour, Boulevardier, Rum Old Fashioned',
        },
        {
          n: 'II',
          wood: 'Cherry Wood',
          note: '& Orange',
          image: 'aroma-cherry-orange',
          text: 'Fruity, balanced and refreshing; gentle sweetness and citrus.',
          signature: 'Manhattan / Old Fashioned',
          drinks: 'Bourbon, Irish Whiskey, Speyside Scotch, Japanese Whisky, Cognac, Aged Rum',
          cocktails: 'Old Fashioned, Manhattan, Whiskey Sour, Sidecar, Brandy Old Fashioned, Amaretto Sour',
        },
        {
          n: 'III',
          wood: 'Apple Wood',
          note: '& Orange',
          image: 'aroma-apple-orange',
          text: 'Light, soft and fruity with bright orange notes.',
          signature: 'Whiskey Sour',
          drinks: 'Irish Whiskey, Bourbon, Canadian Whisky, Speyside Scotch, Aged Rum, Reposado Tequila',
          cocktails: 'Whiskey Sour, Apple Whiskey Sour, Gold Rush, Whisky Highball, Margarita, Paloma',
        },
        {
          n: 'IV',
          wood: 'Oak Wood',
          note: '& Orange',
          image: 'aroma-oak-orange',
          text: 'Deep, warm, distinctly woody, balanced by citrus.',
          signature: 'Oak Smoked Old Fashioned',
          drinks: 'Bourbon, Rye Whiskey, Single Malt Scotch, Blended Scotch, Aged Rum, Cognac',
          cocktails: 'Old Fashioned, Rob Roy, Manhattan, Boulevardier, Sazerac, Rum Old Fashioned',
        },
        {
          n: 'V',
          wood: 'Almond Wood',
          note: 'Mild flavour',
          image: 'aroma-almond',
          text: 'Delicate, gentle smoke that preserves the drink’s character. Almond wood does not necessarily impart an almond flavour.',
          signature: 'Japanese Whisky Highball',
          drinks: 'Irish Whiskey, Japanese Whisky, Speyside Scotch, Bourbon, Cognac, Aged Rum',
          cocktails: 'Whisky Highball, Japanese Whisky Highball, Irish Whiskey Sour, Sidecar, Cognac Old Fashioned, Rum Sour',
        },
      ],
      source: {
        title: 'From wood to experience',
        text: 'Produced in Türkiye from seasonal pruning branches, naturally air-dried for approximately two years. Bark and unsuitable sections are removed. The wood is cut into chips, treated with ozone, blended with selected natural fruit ingredients and packaged without direct hand contact.',
        note: 'Ozone treatment alone is not a guarantee of sterilisation or food safety.',
      },
      refill: {
        label: 'Refills',
        title: 'Running low?',
        text: 'Each jar provides approximately 30 smoking sessions, depending on use. Refills are available in sets of three.',
        warranty: 'Your smoker carries a six-month mechanical warranty.',
        cta: 'Order refills',
        // Placeholder: opens an e-mail to us (as the FAQ says). Replace with the final refill link when it is decided.
        href: 'mailto:contact@whiskysmokermachine.com?subject=Wood%20chip%20refills',
        todo: 'TODO: final link for ordering wood-chip refills',
        contactLabel: 'Support',
      },
    },

    pairings: {
      label: 'IV · Pairings',
      title: 'The perfect pairing.',
      text: 'Suggestions, not fixed rules.',
      whiskyTitle: 'Whisky pairings',
      whisky: [
        ['Bourbon / Tennessee', 'Cherry & Cinnamon'],
        ['Irish / Canadian', 'Apple & Orange'],
        ['Speyside', 'Cherry & Orange'],
        ['Highland / Rye', 'Oak & Orange'],
        ['Islay / Japanese', 'Almond Mild'],
      ],
      cocktailTitle: 'Cocktail pairings',
      cocktail: [
        ['Old Fashioned', 'Cherry Cinnamon / Oak Orange'],
        ['Manhattan', 'Cherry Orange'],
        ['Whiskey Sour / Gold Rush', 'Apple Orange'],
        ['Boulevardier / Rob Roy / Sazerac', 'Oak Orange'],
        ['Sidecar', 'Cherry Orange / Almond'],
        ['Negroni', 'Oak Orange'],
        ['Margarita / Paloma', 'Apple Orange'],
        ['Rum Old Fashioned', 'Cherry Cinnamon'],
        ['Cognac Old Fashioned', 'Almond / Cherry Orange'],
      ],
      byWoodTitle: 'By wood',
      drinksLabel: 'Drinks',
      cocktailsLabel: 'Cocktails',
      recipesTitle: 'Signature cocktails',
      recipesSub: 'Three classic recipes, with smoke.',
      recipes: [
        {
          name: 'Smoked Old Fashioned',
          ingredients: '60 ml bourbon · 1 sugar cube or sugar syrup · 2–3 dashes Angostura bitters · large ice cube',
          method: 'Stir bourbon, sugar and bitters. Add ice. Smoke under the dome with Cherry & Cinnamon or Oak & Orange.',
        },
        {
          name: 'Smoked Manhattan',
          ingredients: '60 ml rye whiskey · 30 ml sweet vermouth · 2 dashes Angostura bitters',
          method: 'Stir with ice, strain into a cocktail glass, smoke with Cherry & Orange and garnish with a cocktail cherry.',
        },
        {
          name: 'Smoked Whiskey Sour',
          ingredients: '60 ml bourbon · 30 ml lemon juice · 20 ml sugar syrup · optional egg white',
          method: 'Shake, pour into a glass and smoke with Apple & Orange.',
        },
      ],
      collectionsTitle: 'Create your collection',
      collectionsSub: 'Three jars, endless combinations.',
      collections: [
        { name: 'The Classic Collection', jars: 'Cherry & Cinnamon · Oak & Orange · Almond Mild', text: 'A balance of warm, deep and delicate character.' },
        { name: 'The Fruity Collection', jars: 'Cherry & Orange · Apple & Orange · Almond Mild', text: 'Fresh and fruity aromas.' },
        { name: 'The Bold Collection', jars: 'Oak & Orange · Cherry & Cinnamon · Cherry & Orange', text: 'Warm and pronounced character.' },
        { name: 'The Cocktail Collection', jars: 'Apple & Orange · Cherry & Orange · Cherry & Cinnamon', text: 'A versatile selection for cocktail presentation.' },
      ],
      cta: { text: 'Choose your three jars when you order.', label: 'Request yours', href: '/#request' },
    },

    credit: 'Crafted by BG WOOD',
  },

  legal: {
    company: 'BG Proje Danışmanlık Ltd. Şti.',
    address: 'Harbiye Caddesi No: 60, Urla, Izmir, Türkiye',
    privacyLabel: 'Privacy notice (KVKK)',
    safety: 'Works with an open flame. For adults aged 18 and over only.',
  },

  footer: {
    instagram: { label: 'Instagram', href: 'https://www.instagram.com/whiskysmokermachine/', text: '@whiskysmokermachine' },
    email: { label: 'E-mail', href: 'mailto:contact@whiskysmokermachine.com', text: 'contact@whiskysmokermachine.com' },
    line: 'Handmade to order.',
    handbook: { href: '/handbook/', text: 'Owner’s handbook' },
  },
} as const;

export const config = {
  /** Cursor smoke effect (scripts/smoke.ts). Not mounted since the manifesto moved over the hero film. */
  smokeEffect: true,
};
