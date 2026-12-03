/* The products shown on the portal. This is the only file you need to edit.
   url   : the address that opens when the card is clicked. Leave it '' until it is ready: the card then shows "Link coming soon".
   line  : one short sentence. Leave it '' to show "Details coming soon".
   icon  : one of pulse, blueprint, map, drive, compass, chart, cap, people.
   items : a card that holds several links (like Calybrate). Each item has its own name, icon, line and url. */
window.SANDBOX_PRODUCTS = [
  {
    name: 'Calybrate', brand: 'calybrate',
    line: 'The diagnostic, the blueprint and the road map, in one place.',
    items: [
      { name: 'Diagnostic', icon: 'pulse', line: 'Assessments for people and organisations: Me, 180, 360 and Culture, with reports.', url: 'https://calybrate.app/' },
      { name: 'Blueprint', icon: 'blueprint', line: 'Turns an organisation\'s purpose, values, practices and SOPs into a living blueprint, and tracks the outcomes.', url: 'https://theculturebp.com/' },
      { name: 'Road map', icon: 'map', line: 'The shared journey map used to plan and track Calybrate. Team sign-in needed.', url: 'https://calybrate-journey-map.vercel.app/' }
    ]
  },
  { name: 'DriveX', group: '', icon: 'drive', line: 'Sri Lanka automotive positioning and market intelligence.', url: 'https://sl-automotive-positioning-map.vercel.app/' },
  { name: 'Career Exploration Map', group: '', icon: 'compass', line: '', url: '' },
  { name: 'Market Intel', group: '', icon: 'chart', line: '', url: '' },
  { name: 'PLDP LMS', group: 'Learning', icon: 'cap', line: 'Learning management for the People Leaders Development Program: batches, modules, resources and assignments.', url: 'https://pldp.sandbox.lk/' },
  { name: 'Sandbox HRIS', group: 'Internal', icon: 'people', line: 'Internal people and client service workspace for Sandbox.', url: 'https://sandbox-hris.vercel.app/' }
];
