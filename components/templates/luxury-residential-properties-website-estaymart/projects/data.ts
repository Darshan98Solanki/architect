// The projects shown on /projects and /projects/[slug]. Edit this file to add real work.
//
// EVERYTHING HERE IS SAMPLE CONTENT until the studio sends its own projects:
// - the pictures are computer renders, so every project is marked `status: 'Concept'`
// - the 360 views are free sample panoramas of other buildings (Poly Haven, CC0), flagged `sample: true`,
//   which shows a "Sample 360 view" label on the page. Replace them with the project's own 360 renders or photos
//   (any 2:1 equirectangular JPG/PNG, e.g. exported from Enscape, Lumion, V-Ray or a 360 camera).
// Add location / area / year / value only when they are real; empty facts are simply not shown.

// 2x2 sheets, cropped by SheetCell (ShowcaseParts.tsx)
const VILLAS = 'hf_20261211_091400_d96c2f2d-88e6-4e09-8dca-34af356060e3.png'; // 2x2 sheet: four villas
const STAGES = 'hf_20261211_091403_907c1310-d2e2-4d83-9f67-623cd096170e.png'; // 2x2 sheet: one villa, four moments
const interior = (n: number) => `https://cdn.jiro.build/EstayMart/All%20Images/catalog%20img%20img%20${n}.png`;
// High-resolution renders (4096 px squares, the same set as the home page hero), resized by the image proxy.
const SKY_BASE =
  'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2F';
const SKY: Record<number, string> = {
  4: 'hf_20261127_103415_609887b7-dde0-4583-a14b-ba58b7be63c7.449711641320bf42bdb79b0f42f47568b22911a3dcf154028de8af86e34eb3ae.png',
  5: 'hf_20261127_103409_1673393f-ca7b-43a8-9cc5-d94b67b36524.f72ce73207e157336b216f5620f437129ee5502d0bc4f8f82c28ac20f49ba471.png',
  6: 'hf_20261127_102504_9eb4d1f7-b5ce-4c86-b953-9b9d9f4c1b26.0bdd8a1a3b8a34791211c38c9187ba9813ba6709dd31009cb92053db315871e8.png',
  7: 'hf_20261127_103401_c60a4fd1-b56c-4e70-b4ec-8f8d10eb5e78.6ba8af55c6b59d1142294bddb1b26efc7ab3b08b08db4339f8a65038553bf88e.png',
  8: 'hf_20261127_103353_3d928954-7c51-4e5b-b69c-53a088732844.9291bd559803c3f14e9454d749180306ef620f1a8ecdb260d2c3c201a1647d3f.png',
  12: 'hf_20261127_103328_5a5f7ff9-f244-4e6d-9875-728ec5388c05.0cb20612a8c336cb197200088b1c3589f7fb6b522fa6355201a35a5516983d1f.png',
  13: 'hf_20261127_103321_c14b5a5c-82b6-48a0-89d6-7f84708e7e04.aa8d0acc27b9dae373c13c542bed30a5aaaa5b69332244d10208d0fc60c47c49.png',
  14: 'hf_20261127_103315_e3640c3e-4a2e-4e6f-8254-16efdc1ff463.8716d8af271b7f31ae7de1345b2a7df5c90defc08410746e44b3bab85ce1bab1.png',
  15: 'hf_20261127_103307_a41621af-980c-4180-9232-e2fd9e3119e0.ed3c1bda28948abd99586c0602520bb8ad8cb91ae00aa2bba1f0ee631ba086dd.png',
  19: 'hf_20261127_103243_ad090375-a654-4851-83b4-b26b90eb27a9.c20bc1fa80f64f1ad336ecccdf5310128a82e4bb437c0e94f17d511bcc4e274f.png',
  20: 'hf_20261127_103236_99475e3a-d4ab-47ca-9945-f4b21aafe62e.065f0039bffc1ab74730bf462418842af5a34e2fbae61f527a125293107a4569.png',
  21: 'hf_20261127_103223_6002d5b4-d51c-450c-87c1-44d5090bc5d4.9bc66429a612d621eb0c41221100b8027d8db0231bfbf6056d632f6ca8e9207c.png',
  22: 'hf_20261127_103216_3b404b5b-581b-417d-a05a-26545aa2f8bb.563cae22dc1bdb146848414e5136f84b815a9878b2091c7c6bc916b8740cb5e0.png',
  23: 'hf_20261127_103209_4170fd84-8e5c-47c9-b789-1f2d154d103a.f2e0f08b4230f4dbc7b8fc250295c9d88495baaddfd53a725369554cf5bc02b4.png',
  28: 'hf_20261127_103134_58cdac9d-4ee1-404d-9d77-da1eec44a0b5.cfa4454e6b5afeddc7d0ca0f7b2fd783ac703d8846c7531c5803181ab0788e46.png',
  29: 'hf_20261127_103127_bb602cee-b9e9-4d89-9923-d93125f25a0b.75fd6e7123b61ba4f43dd4548837cf87a5461c4262b8e910d0c0fc5a32b55060.png',
  30: 'hf_20261127_103116_5b7a60c4-e3a1-4f13-82fc-37c5a6da17fd.afd28714cdcf654ce94fcc08e1f121975f0492bdcc64ee5e22f49a1d8c8ed594.png',
  31: 'hf_20261127_103107_57e9046f-b610-4bb7-9c04-b3913e47664c.b7fd69581b6795aa6e08d328111a4aa018e06a529704855abd447603fa5b6a41.png',
};
export const sky = (i: number, w = 1200) => `${SKY_BASE}${SKY[i]}&w=${w}&q=85`;
const polyHaven = (name: string) => `https://cdn.polyhaven.com/asset_img/primary/${name}.png?width=4096`;

/** A plain image, or one cell (col,row) of a 2x2 sheet. */
export type ProjectImage = { alt: string } & ({ src: string } | { sheet: string; col: number; row: number });
export type Panorama = { name: string; src: string; sample?: boolean };

export type FeatureIcon =
  | 'mountain' | 'waves' | 'wall' | 'sun' | 'pool' | 'stairs' | 'sunset' | 'roof' | 'door' | 'leaf' | 'flame'
  | 'bed' | 'wind' | 'trees' | 'building' | 'lamp' | 'book' | 'sofa';

export type Project = {
  slug: string;
  name: string;
  status: 'Built' | 'Concept';
  type: string; // shown on the card
  features: { icon: FeatureIcon; label: string }[];
  summary: string;
  description: string;
  facts: { label: string; value: string }[];
  images: ProjectImage[]; // the first one is the cover
  panoramas: Panorama[];
};

const SAMPLE_ROOM: Panorama = { name: 'Living room (sample)', src: polyHaven('lebombo'), sample: true };
const SAMPLE_SUITE: Panorama = { name: 'Bedroom (sample)', src: polyHaven('hotel_room'), sample: true };

export const PROJECTS: Project[] = [
  {
    slug: 'cliff-villa',
    name: 'Cliff villa',
    status: 'Concept',
    type: 'Sea villa',
    summary: 'A stone house set into a sea cliff, with terraces stepping down to the water.',
    description:
      'The house follows the line of the rock. Thick stone walls keep it cool, and every main room opens to a terrace facing the sea.',
    facts: [{ label: 'Type', value: 'Private house' }],
    images: [
      { sheet: VILLAS, col: 0, row: 0, alt: 'Concept render: white villa on a cliff above the sea' },
      { sheet: STAGES, col: 0, row: 0, alt: 'Concept render: the villa on the cliff edge, morning fog' },
      { sheet: STAGES, col: 0, row: 1, alt: 'Concept render: terrace and pool at sunset' },
      { sheet: STAGES, col: 1, row: 1, alt: 'Concept render: the villa lit up at night' },
      { src: interior(1), alt: 'Concept render: bedroom with full-height glass and hill views' },
    ],
    features: [
      { icon: 'mountain', label: 'Built into the rock' },
      { icon: 'waves', label: 'Sea-facing terraces' },
      { icon: 'wall', label: 'Thick stone walls' },
      { icon: 'sun', label: 'Shaded outdoor rooms' },
      { icon: 'pool', label: 'Cliff-edge pool' },
      { icon: 'stairs', label: 'Terraced levels' },
    ],
    panoramas: [SAMPLE_ROOM, SAMPLE_SUITE],
  },
  {
    slug: 'sunset-terrace-house',
    name: 'Sunset terrace house',
    status: 'Concept',
    type: 'Private house',
    summary: 'A low house around a pool terrace, turned to catch the evening sun.',
    description:
      'Living spaces open fully onto one long terrace. Deep roofs shade the glass in summer and let the low winter sun in.',
    facts: [{ label: 'Type', value: 'Private house' }],
    images: [
      { sheet: VILLAS, col: 1, row: 0, alt: 'Concept render: house with a pool terrace at sunset' },
      { src: interior(4), alt: 'Concept render: living and dining room facing the sunset' },
      { src: interior(2), alt: 'Concept render: living room with a fireplace' },
    ],
    features: [
      { icon: 'sunset', label: 'West-facing terrace' },
      { icon: 'pool', label: 'Terrace pool' },
      { icon: 'roof', label: 'Deep roof overhangs' },
      { icon: 'door', label: 'Fully opening glass' },
      { icon: 'leaf', label: 'Native planting' },
      { icon: 'flame', label: 'Outdoor hearth' },
    ],
    panoramas: [SAMPLE_ROOM],
  },
  {
    slug: 'hillside-house',
    name: 'Hillside house',
    status: 'Concept',
    type: 'Family house',
    summary: 'A two-storey family house on a slope, with gardens on every level.',
    description:
      'Two floors sit on stone terraces that follow the hill. Each bedroom has its own balcony, and the stairs double as a garden path.',
    facts: [{ label: 'Type', value: 'Family house' }],
    images: [
      { sheet: VILLAS, col: 0, row: 1, alt: 'Concept render: two-storey white house on a planted slope' },
      { src: interior(5), alt: 'Concept render: double-height living room' },
      { src: interior(6), alt: 'Concept render: open living area with a gallery above' },
    ],
    features: [
      { icon: 'stairs', label: 'Stepped stone terraces' },
      { icon: 'leaf', label: 'Garden on every level' },
      { icon: 'bed', label: 'Balcony to each bedroom' },
      { icon: 'sun', label: 'Double-height living' },
      { icon: 'mountain', label: 'Follows the slope' },
      { icon: 'wind', label: 'Cross ventilation' },
    ],
    panoramas: [SAMPLE_SUITE],
  },
  {
    slug: 'courtyard-house',
    name: 'Courtyard house',
    status: 'Concept',
    type: 'Courtyard house',
    summary: 'A single-storey house built around a quiet stone courtyard.',
    description:
      'Rooms wrap a shaded courtyard, so every space gets light and air from two sides while staying private from the street.',
    facts: [{ label: 'Type', value: 'Private house' }],
    images: [
      { sheet: VILLAS, col: 1, row: 1, alt: 'Concept render: white courtyard house with cypress trees' },
      { src: interior(7), alt: 'Concept render: living room with a curved stair' },
      { src: interior(3), alt: 'Concept render: lounge with a floating stair and stone wall' },
    ],
    features: [
      { icon: 'trees', label: 'Private courtyard' },
      { icon: 'wind', label: 'Air from two sides' },
      { icon: 'wall', label: 'Stone and lime walls' },
      { icon: 'stairs', label: 'Sculpted stair' },
      { icon: 'sun', label: 'Daylight in every room' },
      { icon: 'door', label: 'Quiet street front' },
    ],
    panoramas: [SAMPLE_ROOM, SAMPLE_SUITE],
  },

  {
    slug: 'sky-penthouse',
    name: 'Sky penthouse',
    status: 'Concept',
    type: 'Penthouse',
    summary: 'A rooftop home above the city, wrapped around a glass-edged pool.',
    description:
      'The top floor of a tower becomes a house of its own. Living rooms open onto a pool deck with the whole skyline around it, and warm timber keeps it calm at night.',
    facts: [{ label: 'Type', value: 'Penthouse' }],
    features: [
      { icon: 'pool', label: 'Glass-edged pool' },
      { icon: 'building', label: 'Whole top floor' },
      { icon: 'sunset', label: 'Skyline views' },
      { icon: 'door', label: 'Sliding glass walls' },
      { icon: 'lamp', label: 'Warm night lighting' },
      { icon: 'leaf', label: 'Roof garden' },
    ],
    images: [
      { src: sky(4), alt: 'Concept render: rooftop pool and penthouse above the city at sunset' },
      { src: sky(5), alt: 'Concept render: pool deck looking into the glass living room' },
      { src: sky(6), alt: 'Concept render: living room with glass walls and city views' },
      { src: sky(7), alt: 'Concept render: lounge with a low table and warm lighting' },
      { src: sky(8), alt: 'Concept render: long dining hall with a chandelier' },
    ],
    panoramas: [SAMPLE_ROOM, SAMPLE_SUITE],
  },
  {
    slug: 'library-house',
    name: 'Library house',
    status: 'Concept',
    type: 'Private house',
    summary: 'A timber-lined house built around books, with a bedroom facing the vineyards.',
    description:
      'Shelves run from floor to ceiling and frame each room. The house opens step by step until the bedroom window looks straight down the valley.',
    facts: [{ label: 'Type', value: 'Private house' }],
    features: [
      { icon: 'book', label: 'Floor-to-ceiling library' },
      { icon: 'sofa', label: 'Reading lounge' },
      { icon: 'bed', label: 'Valley-view bedroom' },
      { icon: 'trees', label: 'Vineyard outlook' },
      { icon: 'lamp', label: 'Hidden lighting' },
      { icon: 'wall', label: 'Timber-lined rooms' },
    ],
    images: [
      { src: sky(13), alt: 'Concept render: library lounge with timber shelves' },
      { src: sky(12), alt: 'Concept render: lounge leading to the library' },
      { src: sky(14), alt: 'Concept render: bedroom framed by bookshelves' },
      { src: sky(15), alt: 'Concept render: bedroom with a large window over the vineyards' },
    ],
    panoramas: [SAMPLE_SUITE],
  },
  {
    slug: 'olive-grove-villa',
    name: 'Olive grove villa',
    status: 'Concept',
    type: 'Country villa',
    summary: 'A stone villa at the end of an olive-lined path, built around a courtyard pool.',
    description:
      'A long garden path leads through olives and cypress to a shaded entrance. Inside, arched rooms open onto a courtyard with a still pool at its centre.',
    facts: [{ label: 'Type', value: 'Country villa' }],
    features: [
      { icon: 'trees', label: 'Olive and cypress garden' },
      { icon: 'pool', label: 'Courtyard pool' },
      { icon: 'wall', label: 'Local stone' },
      { icon: 'roof', label: 'Timber-beamed ceilings' },
      { icon: 'lamp', label: 'Lantern-lit arches' },
      { icon: 'stairs', label: 'Stone stair hall' },
    ],
    images: [
      { src: sky(19), alt: 'Concept render: stone villa at the end of an olive-lined path' },
      { src: sky(20), alt: 'Concept render: shaded entrance between olive trees' },
      { src: sky(21), alt: 'Concept render: entrance hall with a stone stair' },
      { src: sky(22), alt: 'Concept render: hall opening onto the courtyard' },
      { src: sky(23), alt: 'Concept render: courtyard with a long pool' },
    ],
    panoramas: [SAMPLE_ROOM],
  },
  {
    slug: 'lakeside-pavilion',
    name: 'Lakeside pavilion',
    status: 'Concept',
    type: 'Lake house',
    summary: 'A glass pavilion at the water’s edge, reached along a lavender walk.',
    description:
      'A timber walkway runs between lavender to a light glass pavilion. The roof floats over the living room, so the lake fills every wall.',
    facts: [{ label: 'Type', value: 'Lake house' }],
    features: [
      { icon: 'waves', label: 'On the water’s edge' },
      { icon: 'leaf', label: 'Lavender walk' },
      { icon: 'door', label: 'Glass on four sides' },
      { icon: 'roof', label: 'Floating roof' },
      { icon: 'sunset', label: 'Sunset over the lake' },
      { icon: 'sofa', label: 'Open living room' },
    ],
    images: [
      { src: sky(28), alt: 'Concept render: timber walkway through lavender to the lake' },
      { src: sky(29), alt: 'Concept render: glass pavilion on the lake at sunset' },
      { src: sky(30), alt: 'Concept render: glass living room facing the lake' },
      { src: sky(31), alt: 'Concept render: lounge looking out over the water' },
    ],
    panoramas: [SAMPLE_ROOM, SAMPLE_SUITE],
  },
];

export const getProject = (slug: string) => PROJECTS.find((p) => p.slug === slug);

/** The three hero slides on /projects: a giant title over a full-bleed render, each tied to a project. */
export const HERO_SLIDES = [
  { slug: 'olive-grove-villa', title: ['SELECTED PROJECTS'], size: 8.25, left: 2.6, topVh: 3.2, photo: sky(19, 2400), position: 'center 62%', thumb: sky(20, 400),
    caption: ['Selected projects', 'Homes designed around the land, the light and the people who live in them.'] },
  { slug: 'sky-penthouse', title: ['DESIGNED TO STAY'], size: 8.25, left: 2.6, topVh: 3.2, photo: sky(4, 2400), position: 'center 55%', thumb: sky(5, 400),
    caption: ['Sky penthouse', 'A rooftop home above the city, wrapped around a glass-edged pool.'] },
  { slug: 'lakeside-pavilion', title: ['EXPLORE', 'OUR WORK'], size: 9.6, left: 7, topVh: 5, photo: sky(28, 2400), position: 'center 40%', thumb: sky(29, 400),
    caption: ['Lakeside pavilion', 'A glass pavilion at the water’s edge, reached along a lavender walk.'] },
];
