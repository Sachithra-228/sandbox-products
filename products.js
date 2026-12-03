/* The products shown on the portal. This is the file you edit to change products.
   slug  : short unique name used in the page address, for example #/p/blueprint
   line  : one short sentence. Leave it '' to show "Details coming soon".
   live  : production = the live site, development = the development site. Leave out what does not exist yet.
   logo  : img = picture shown big in the moving row, word = the name beside or under it, small = a second line.
           Leave img out to show the name only (until a real logo arrives).
   theme : the page colours when the product is open. Leave it out to keep the Sandbox black and yellow.
   wash  : the product's slide on the products page. word = the giant word (short is best), colour = slide background,
           ink = text colour on it, card / cardInk = the card in the middle. Add photo: 'assets/...' to fill the card with a picture.
   icon  : pulse, blueprint, map, drive, compass, chart, cap or people (used in the sidebar).
   items : a product family (like Calybrate) with its own products.
   Documents are listed in docs-manifest.js. */
window.SANDBOX_PRODUCTS = [
  {
    slug: 'calybrate', name: 'Calybrate',
    line: 'The diagnostic, the blueprint and the road map, in one place.',
    wash: { word: 'Calybrate', colour: '#5b2596', ink: '#f4eaff', card: '#13061f', cardInk: '#ffffff' },
    logo: { img: 'assets/logos/calybrate.png', word: 'Calybrate' },
    theme: { bg: '#13061f', panel: '#1e0d31', line: '#3b2257', accent: '#b27cf5', accentDark: '#9d5fee', on: '#16052a' },
    items: [
      { slug: 'diagnostic', name: 'Diagnostic', full: 'Calybrate Diagnostic', icon: 'pulse', line: 'Assessments for people and organisations: Me, 180, 360 and Culture, with reports.',
        live: { production: 'https://calybrate.app/', development: 'https://dev.calybrate.app/' } },
      { slug: 'blueprint', name: 'Blueprint', full: 'Calybrate Blueprint', icon: 'blueprint', line: 'Turns an organisation\'s purpose, values, practices and SOPs into a living blueprint, and tracks the outcomes.',
        live: { production: 'https://theculturebp.com/', development: 'https://dev.theculturebp.com/' } },
      { slug: 'road-map', name: 'Road map', full: 'Calybrate Road map', icon: 'map', line: 'The shared journey map used to plan and track Calybrate. Team sign-in needed.',
        live: { production: 'https://calybrate-journey-map.vercel.app/' } }
    ]
  },
  { slug: 'drivex', name: 'DriveX', icon: 'drive', wash: { word: 'DriveX', colour: '#0a4663', ink: '#ffc629', card: '#031b29', cardInk: '#ffffff' },
    line: 'Sri Lanka automotive positioning and market intelligence.',
    logo: { img: 'assets/logos/drivex.svg', word: 'DRIVEX', small: 'SL Auto Intelligence', wide: true },
    theme: { bg: '#031b29', panel: '#082b3f', line: '#17485f', accent: '#ffc629', accentDark: '#e8ae0e', on: '#05141d' },
    live: { production: 'https://sl-automotive-positioning-map.vercel.app/' } },
  { slug: 'career-exploration-map', name: 'Career Exploration Map', icon: 'compass', wash: { word: 'Career', colour: '#ffd403', ink: '#14130b', card: '#121212', cardInk: '#ffffff' },
    line: 'From a CV and a PersonaMap personality report to career areas to explore. A research prototype.', logo: { word: 'Career Exploration Map' }, live: {} },
  { slug: 'market-intel', name: 'Market Intel', icon: 'chart', wash: { word: 'Market', colour: '#121212', ink: '#ffd403', card: '#ffd403', cardInk: '#14130b' },
    line: '', logo: { word: 'Market Intel' }, live: {} },
  { slug: 'pldp', name: 'PLDP LMS', group: 'Learning', icon: 'cap', wash: { word: 'PLDP', colour: '#f1dc98', ink: '#3a2e05', card: '#17150f', cardInk: '#ffffff' },
    line: 'Learning management for the People Leaders Development Program: batches, modules, resources and assignments.',
    logo: { word: 'PLDP', small: 'Learning Management' },
    theme: { bg: '#17150f', panel: '#232016', line: '#3d3825', accent: '#eeca44', accentDark: '#d4ae28', on: '#17150f' },
    live: { production: 'https://pldp.sandbox.lk/' } },
  { slug: 'hris', name: 'Sandbox HRIS', group: 'Internal', icon: 'people', wash: { word: 'HRIS', colour: '#2a2818', ink: '#f6df69', card: '#f6df69', cardInk: '#12110b' },
    line: 'Internal people and client service workspace for Sandbox.',
    logo: { word: 'HRIS', small: 'People & Projects' },
    theme: { bg: '#0d0d0b', panel: '#181712', line: '#2f2d22', accent: '#f6df69', accentDark: '#e2c94a', on: '#12110b' },
    live: { production: 'https://sandbox-hris.vercel.app/' } }
];
