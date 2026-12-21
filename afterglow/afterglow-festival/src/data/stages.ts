import { Stage } from '@/src/types/festival';

export const STAGES: Stage[] = [
  {
    id: 'main-stage',
    name: 'Main Stage',
    shortName: 'Main Stage',
    vibe: 'Anthems, live bands & headlining visual shows',
    capacityLabel: '12,000 capacity',
    accentHex: '#C8FF00',
    mapCoords: { x: 50, y: 26 },
    description:
      'Set at the natural amphitheatre overlooking the river bend, Main Stage pairs massive LED monoliths with crisp open-air acoustics from afternoon openers through midnight closers.',
    soundSystem: 'L-Acoustics K1 / K2 Array',
  },
  {
    id: 'underground-stage',
    name: 'Underground Stage',
    shortName: 'Underground',
    vibe: 'Deep techno, analog modular live sets & industrial lighting',
    capacityLabel: '3,500 capacity',
    accentHex: '#9D4EDD',
    mapCoords: { x: 20, y: 50 },
    description:
      'An intimate open-sided steel canopy inspired by warehouse club culture. Expect hypnotic lighting beams, zero-compromise low end, and extended late-night DJ transitions.',
    soundSystem: 'Funktion-One Vero VX',
  },
  {
    id: 'sunset-stage',
    name: 'Sunset Stage',
    shortName: 'Sunset',
    vibe: 'Indie pop, soulful grooves & golden-hour live acts',
    capacityLabel: '4,800 capacity',
    accentHex: '#FF6B2C',
    mapCoords: { x: 80, y: 46 },
    description:
      'Oriented directly toward the western horizon over the meadow. Come for warm analog synths, breezy indie hooks, and cocktails beneath festoon lights as the sky turns amber.',
    soundSystem: 'd&b audiotechnik GSL',
  },
  {
    id: 'electronic-arena',
    name: 'Electronic Arena',
    shortName: 'Electronic Arena',
    vibe: 'Bass music, breaks, UK garage & kinetic lasers',
    capacityLabel: '5,500 capacity',
    accentHex: '#38BDF8',
    mapCoords: { x: 64, y: 74 },
    description:
      'Our 360-degree tented arena built for peak-hour energy. Synced laser grids, low-ceiling warmth, and a crowd packed shoulder to shoulder from open to close.',
    soundSystem: 'Void Acoustics Incubus',
  },
];
