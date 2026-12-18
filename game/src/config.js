// Bloom & Bruiser tuning: campaign bosses, difficulties, seasons, palette.
export const GAME_TITLE = 'BLOOM & BRUISER';
export const HAND_SIZE = 6;
export const BED_COUNT = 3;
export const BASE_SUN = 3;
export const PLAYER_MAX_HP = 48;
export const HEAL_BETWEEN_DUELS = 10;

export const DIFFICULTIES = [
  { id: 'sprout', name: 'Sprout', blurb: 'Gentle weeds', bossHp: 0.8, bossHit: 0.75 },
  { id: 'gardener', name: 'Gardener', blurb: 'A fair fight', bossHp: 1, bossHit: 1 },
  { id: 'bramble', name: 'Bramble', blurb: 'Thorny trouble', bossHp: 1.25, bossHit: 1.3 },
];

export const SEASONS = [
  { id: 'sun', name: 'Sun', icon: 'sun', buff: '+1 Sun this turn' },
  { id: 'rain', name: 'Rain', icon: 'rain', buff: 'Beds grow +1' },
  { id: 'wind', name: 'Wind', icon: 'wind', buff: 'Bees hit +3, draw +1' },
];

export const BOSSES = [
  {
    id: 'imp', name: 'Sprout Imp', title: 'the pot-thief', hp: 60, hue: '#57b24a',
    taunt: 'My pots! My pots!', wilted: 'Oof… repotted…',
    pattern: [
      { kind: 'chomp', label: 'Chomp', value: 11 },
      { kind: 'spore', label: 'Itch Spores', value: 2 },
      { kind: 'chomp', label: 'Chomp', value: 14 },
      { kind: 'guard', label: 'Leaf Guard', value: 8 },
    ],
  },
  {
    id: 'venus', name: 'Madame Venus', title: 'the greenhouse diva', hp: 96, hue: '#e75480',
    taunt: 'Darling, you look… edible.', wilted: 'My petals! Ruined!',
    pattern: [
      { kind: 'chomp', label: 'Grand Chomp', value: 16 },
      { kind: 'smash', label: 'Bed Smash', value: 0 },
      { kind: 'spore', label: 'Perfume Poison', value: 3 },
      { kind: 'chomp', label: 'Grand Chomp', value: 19 },
      { kind: 'guard', label: 'Petal Guard', value: 12 },
    ],
  },
  {
    id: 'compost', name: 'King Compost', title: 'lord of the heap', hp: 132, hue: '#8a6d3b',
    taunt: 'All gardens rot for me!', wilted: 'I am… mulch…',
    pattern: [
      { kind: 'chomp', label: 'Heap Slam', value: 19 },
      { kind: 'spore', label: 'Rot Cloud', value: 4 },
      { kind: 'smash', label: 'Bed Smash', value: 0 },
      { kind: 'chomp', label: 'Heap Slam', value: 23 },
      { kind: 'heal', label: 'Devour Scraps', value: 10 },
      { kind: 'guard', label: 'Bark Guard', value: 14 },
    ],
  },
];

export const TYPE_STYLE = {
  tool: { name: 'Tool', color: '#e4572e', soft: '#ffe3d6', shape: 'triangle' },
  seed: { name: 'Seed', color: '#2e9e4f', soft: '#dcf5e3', shape: 'leaf' },
  water: { name: 'Water', color: '#1d7fd1', soft: '#d9efff', shape: 'drop' },
  bee: { name: 'Bee', color: '#d99a00', soft: '#fff0c2', shape: 'hex' },
  guard: { name: 'Guard', color: '#7b4fd0', soft: '#eadfff', shape: 'shield' },
  compost: { name: 'Compost', color: '#8a5a2b', soft: '#f3e2cd', shape: 'circle' },
};
