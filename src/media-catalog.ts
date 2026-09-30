export const projectArt = ['vora','forme','play','nasyrtech-stationery','orbit','pulse','relay','signal','lumen','kinetic'];
export const serviceArt = ['brandkit','orbit','pulse','signal','animation','play','relay'];
export const artworkAlt: Record<string,string> = {
  'nasyrtech-studio': 'NasyrTech circuit N and custom wordmark in royal blue and brushed metal in a conceptual studio interior',
  'nasyrtech-stationery': 'NasyrTech logo on royal-blue presentation folders, textured business cards, letterhead and a navy notebook',
  'nasyrtech-merch': 'NasyrTech branded navy T-shirt, royal-blue tote and cap, and a silver bottle with the circuit N logo',
  'nasyrtech-packaging': 'NasyrTech royal-blue welcome box with foil logo, embossed notebook, printed card and brushed-metal pen',
  vora: 'VORA black over-ear headphones and textured royal-blue packaging in a cinematic product scene',
  forme: 'FORME silver and chalk-white skincare packaging on travertine with royal-blue silk',
  play: 'Cobalt handheld game console in an original architectural game world with chrome and lime accents',
  brandkit: 'Royal-blue stationery, textured paper, silver cards and a navy tote in a brand application concept',
  orbit: 'ORBIT e-commerce concept presented on a laptop beside outdoor products on a limestone plinth',
  pulse: 'PULSE mobile wellness app concept displayed on three graphite phones with blue exercise accessories',
  relay: 'Glass AI core connecting document panels and server modules through illuminated blue data paths',
  signal: 'SIGNAL royal-blue billboard and campaign installation in a modern architectural plaza',
  lumen: 'LUMEN SaaS planning interface on a desktop and tablet in a refined product workspace',
  kinetic: 'Sculptural metallic M and dimensional cobalt ribbons in a cinematic motion-design scene',
  animation: 'An animation production desk with storyboard frames, character sketches and a dimensional product scene',
  studio: 'An art-directed creative workspace with material samples, design books and a blue workstation',
};
export const artSrc = (name: string, width = 1440) => `/images/generated/${name}-${width}.webp`;
export const artSrcSet = (name: string) => [720,1440,2560,3840].map(w => `${artSrc(name,w)} ${w}w`).join(', ');
