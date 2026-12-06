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
      { image: 'case-board-detail', alt: 'The walnut smoker board with its T-shaped metal handles and the signed plate in the lid' },
      { image: 'case-open-full', alt: 'The open carry case with the walnut smoker, glass dome, wood chip jars and signed plate' },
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
    price: { from: 'From', value: '$750', note: 'USD · approx. 35,000 TL' },
    delivery: { figure: '10–15', unit: 'days', text: 'Made and delivered.' },
    express: 'Express service: +10% on the price. Your smoker is ready for shipment within 2 business days.',
    shipping: [
      'Within Türkiye, shipping is included.',
      'Worldwide by UPS Express, 3–5 business days in addition to production time. Shipping is calculated separately, based on destination country.',
    ],
    specs: [
      { name: 'Smoker', value: '28 × 40 × 7 cm', sub: 'approx. 2 kg' },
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
  },
} as const;

export const config = {
  /** Cursor smoke effect (scripts/smoke.ts). Not mounted since the manifesto moved over the hero film. */
  smokeEffect: true,
};
