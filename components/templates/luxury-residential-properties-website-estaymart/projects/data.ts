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
const polyHaven = (name: string) => `https://cdn.polyhaven.com/asset_img/primary/${name}.png?width=4096`;

/** A plain image, or one cell (col,row) of a 2x2 sheet. */
export type ProjectImage = { alt: string } & ({ src: string } | { sheet: string; col: number; row: number });
export type Panorama = { name: string; src: string; sample?: boolean };

export type Project = {
  slug: string;
  name: string;
  status: 'Built' | 'Concept';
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
    panoramas: [SAMPLE_ROOM, SAMPLE_SUITE],
  },
  {
    slug: 'sunset-terrace-house',
    name: 'Sunset terrace house',
    status: 'Concept',
    summary: 'A low house around a pool terrace, turned to catch the evening sun.',
    description:
      'Living spaces open fully onto one long terrace. Deep roofs shade the glass in summer and let the low winter sun in.',
    facts: [{ label: 'Type', value: 'Private house' }],
    images: [
      { sheet: VILLAS, col: 1, row: 0, alt: 'Concept render: house with a pool terrace at sunset' },
      { src: interior(4), alt: 'Concept render: living and dining room facing the sunset' },
      { src: interior(2), alt: 'Concept render: living room with a fireplace' },
    ],
    panoramas: [SAMPLE_ROOM],
  },
  {
    slug: 'hillside-house',
    name: 'Hillside house',
    status: 'Concept',
    summary: 'A two-storey family house on a slope, with gardens on every level.',
    description:
      'Two floors sit on stone terraces that follow the hill. Each bedroom has its own balcony, and the stairs double as a garden path.',
    facts: [{ label: 'Type', value: 'Family house' }],
    images: [
      { sheet: VILLAS, col: 0, row: 1, alt: 'Concept render: two-storey white house on a planted slope' },
      { src: interior(5), alt: 'Concept render: double-height living room' },
      { src: interior(6), alt: 'Concept render: open living area with a gallery above' },
    ],
    panoramas: [SAMPLE_SUITE],
  },
  {
    slug: 'courtyard-house',
    name: 'Courtyard house',
    status: 'Concept',
    summary: 'A single-storey house built around a quiet stone courtyard.',
    description:
      'Rooms wrap a shaded courtyard, so every space gets light and air from two sides while staying private from the street.',
    facts: [{ label: 'Type', value: 'Private house' }],
    images: [
      { sheet: VILLAS, col: 1, row: 1, alt: 'Concept render: white courtyard house with cypress trees' },
      { src: interior(7), alt: 'Concept render: living room with a curved stair' },
      { src: interior(3), alt: 'Concept render: lounge with a floating stair and stone wall' },
    ],
    panoramas: [SAMPLE_ROOM, SAMPLE_SUITE],
  },
];

export const getProject = (slug: string) => PROJECTS.find((p) => p.slug === slug);
