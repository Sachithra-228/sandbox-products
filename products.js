/* The products shown on the portal. This is the file you edit to change products.
   slug  : short unique name used in the page address, for example #/p/blueprint
   line  : one short sentence. Leave it '' to show "Details coming soon".
   live  : production = the live site, development = the development site. Leave out what does not exist yet.
   icon  : one of pulse, blueprint, map, drive, compass, chart, cap, people.
   items : a card that holds several products (like Calybrate).
   Documents are added separately (see README): they are stored encrypted, listed in docs-manifest.js. */
window.SANDBOX_PRODUCTS = [
  {
    name: 'Calybrate', brand: 'calybrate',
    line: 'The diagnostic, the blueprint and the road map, in one place.',
    items: [
      { slug: 'diagnostic', name: 'Diagnostic', full: 'Calybrate Diagnostic', icon: 'pulse', line: 'Assessments for people and organisations: Me, 180, 360 and Culture, with reports.',
        live: { production: 'https://calybrate.app/', development: 'https://dev.calybrate.app/' } },
      { slug: 'blueprint', name: 'Blueprint', full: 'Calybrate Blueprint', icon: 'blueprint', line: 'Turns an organisation\'s purpose, values, practices and SOPs into a living blueprint, and tracks the outcomes.',
        live: { production: 'https://theculturebp.com/', development: 'https://dev.theculturebp.com/' } },
      { slug: 'road-map', name: 'Road map', full: 'Calybrate Road map', icon: 'map', line: 'The shared journey map used to plan and track Calybrate. Team sign-in needed.',
        live: { production: 'https://calybrate-journey-map.vercel.app/' } }
    ]
  },
  { slug: 'drivex', name: 'DriveX', icon: 'drive', line: 'Sri Lanka automotive positioning and market intelligence.', live: { production: 'https://sl-automotive-positioning-map.vercel.app/' } },
  { slug: 'career-exploration-map', name: 'Career Exploration Map', icon: 'compass', line: '', live: {} },
  { slug: 'market-intel', name: 'Market Intel', icon: 'chart', line: '', live: {} },
  { slug: 'pldp', name: 'PLDP LMS', group: 'Learning', icon: 'cap', line: 'Learning management for the People Leaders Development Program: batches, modules, resources and assignments.', live: { production: 'https://pldp.sandbox.lk/' } },
  { slug: 'hris', name: 'Sandbox HRIS', group: 'Internal', icon: 'people', line: 'Internal people and client service workspace for Sandbox.', live: { production: 'https://sandbox-hris.vercel.app/' } }
];
