export const finishes = [
  {
    id: 'silver',
    code: 'H1-SG',
    name: 'Silver Gelatin',
    color: '#b9c0cc',
    swatch: 'linear-gradient(145deg, #d7dce5 0%, #aeb6c4 55%, #8b93a2 100%)',
    note: 'Bead-blasted titanium.',
    image: '/images/phone-silver.jpg',
  },
  {
    id: 'cyan',
    code: 'H1-CY',
    name: 'Cyanotype',
    color: '#3d6fb6',
    swatch: 'linear-gradient(145deg, #5283c9 0%, #3865a6 55%, #274878 100%)',
    note: 'Deep blue frosted glass.',
    image: '/images/phone-cyan.jpg',
  },
  {
    id: 'safe',
    code: 'H1-SF',
    name: 'Safelight',
    color: '#b4473f',
    swatch: 'linear-gradient(145deg, #ca5b53 0%, #ad433b 55%, #7e2e29 100%)',
    note: 'Darkroom red, limited run.',
    image: '/images/phone-safe.jpg',
  },
  {
    id: 'carbon',
    code: 'H1-CB',
    name: 'Carbon Print',
    color: '#3a3d45',
    swatch: 'linear-gradient(145deg, #555a66 0%, #373a42 55%, #222429 100%)',
    note: 'Matte black ceramic.',
    image: '/images/phone-carbon.jpg',
  },
] as const;

export type Finish = (typeof finishes)[number];

export const hotspots = [
  {
    code: '01',
    name: 'Main camera',
    spec: '50 MP · 1″ CMOS · f/1.6–f/4.0',
    x: 37,
    y: 23,
    text: '50 MP, 1-inch sensor, f/1.6–f/4 variable aperture.',
  },
  {
    code: '02',
    name: 'Telephoto',
    spec: '64 MP · 115 mm eq. · 6-stop OIS',
    x: 64,
    y: 23,
    text: '64 MP periscope, 5× optical, stabilised to 6 stops.',
  },
  {
    code: '03',
    name: 'Frame',
    spec: 'Grade 5 Ti · 7.9 mm · IP68',
    x: 17,
    y: 50,
    text: 'Grade 5 titanium, 7.9 mm thin, IP68.',
  },
  {
    code: '04',
    name: 'Battery',
    spec: '5,600 mAh Si-C · 90 W / 50 W',
    x: 50,
    y: 67,
    text: '5,600 mAh silicon-carbon, 90 W wired, 50 W wireless.',
  },
] as const;

export const models = ['Halide One', 'Halide One Pro'] as const;
export type ModelName = (typeof models)[number];

export const prices = ['$899', '$1,099'] as const;

export const specs = [
  ['Display', '6.3″ OLED, 1–120 Hz', '6.8″ LTPO OLED, 1–144 Hz'],
  ['Chip', 'H2, 3 nm', 'H2 Pro, 3 nm'],
  ['Memory / storage', '12 GB / 256 GB', '16 GB / 512 GB'],
  ['Telephoto', '3× optical', '5× periscope'],
  ['Battery', '5,000 mAh', '5,600 mAh'],
  ['Weight', '189 g', '214 g'],
] as const;
