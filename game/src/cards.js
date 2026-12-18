// The card catalogue: tools hit now, seeds grow in beds, water speeds them,
// bees cash in blooms, guards blunt the boss, compost turns junk into fuel.
export const CARDS = {
  shears:   { name: 'Pruning Shears', type: 'tool', cost: 1, value: 7, icon: 'shears', dmg: 7, text: 'Deal 7 damage.' },
  spade:    { name: 'Trusty Spade', type: 'tool', cost: 2, value: 12, icon: 'spade', dmg: 12, text: 'Deal 12 damage.' },
  fork:     { name: 'Garden Fork', type: 'tool', cost: 1, value: 5, icon: 'fork', dmg: 5, poison: 2, text: 'Deal 5. Poison 2.' },
  saw:      { name: 'Pruning Saw', type: 'tool', cost: 2, value: 9, icon: 'saw', dmg: 9, draw: 1, text: 'Deal 9. Draw 1.' },
  sunflower:{ name: 'Sunflower Seed', type: 'seed', cost: 1, value: 11, icon: 'sunflower', bloom: 11, need: 2, text: 'Plant: blooms for 11.' },
  chili:    { name: 'Chili Seed', type: 'seed', cost: 1, value: 8, icon: 'chili', bloom: 8, need: 1, bloomPoison: 3, text: 'Plant: blooms 8, poison 3.' },
  pumpkin:  { name: 'Pumpkin Seed', type: 'seed', cost: 2, value: 20, icon: 'pumpkin', bloom: 20, need: 3, text: 'Plant: blooms for 20.' },
  mint:     { name: 'Mint Seed', type: 'seed', cost: 0, value: 5, icon: 'mint', bloom: 5, need: 1, bloomHeal: 4, text: 'Plant: blooms 5, heal 4.' },
  can:      { name: 'Watering Can', type: 'water', cost: 1, value: 2, icon: 'can', grow: 1, text: 'All beds grow +1.' },
  hose:     { name: 'Fire Hose', type: 'water', cost: 2, value: 3, icon: 'hose', grow: 2, dmg: 3, text: 'Beds grow +2. Deal 3.' },
  rainjar:  { name: 'Rain Jar', type: 'water', cost: 0, value: 1, icon: 'jar', grow: 1, draw: 1, text: 'Beds grow +1. Draw 1.' },
  bee:      { name: 'Busy Bee', type: 'bee', cost: 1, value: 6, icon: 'bee', dmg: 6, perBloom: 4, text: 'Deal 6, +4 per bloom.' },
  swarm:    { name: 'Bee Swarm', type: 'bee', cost: 2, value: 10, icon: 'swarm', dmg: 10, perBed: 3, text: 'Deal 10, +3 per bed.' },
  pot:      { name: 'Upside-Down Pot', type: 'guard', cost: 1, value: 9, icon: 'pot', shield: 9, text: 'Gain 9 shield.' },
  thorns:   { name: 'Thorn Apron', type: 'guard', cost: 1, value: 4, icon: 'thorns', shield: 4, thorns: 4, text: 'Shield 4. Thorns 4.' },
  trellis:  { name: 'Iron Trellis', type: 'guard', cost: 2, value: 15, icon: 'trellis', shield: 15, text: 'Gain 15 shield.' },
  peel:     { name: 'Banana Peel', type: 'compost', cost: 0, value: 2, icon: 'peel', compost: true, text: 'Compost: +1 Sun, draw 1.' },
  grounds:  { name: 'Coffee Grounds', type: 'compost', cost: 0, value: 3, icon: 'grounds', compost: true, grow: 1, text: 'Compost: grow +1 too.' },
  feast:    { name: 'Harvest Feast', type: 'guard', cost: 2, value: 8, icon: 'feast', heal: 8, draw: 1, text: 'Heal 8. Draw 1.' },
  tonic:    { name: 'Weedkiller Tonic', type: 'tool', cost: 1, value: 4, icon: 'tonic', poison: 5, text: 'Poison 5.' },
};

export const STARTER_DECK = [
  'shears', 'shears', 'spade', 'fork', 'fork', 'saw',
  'sunflower', 'sunflower', 'chili', 'chili', 'pumpkin', 'mint',
  'can', 'can', 'hose', 'rainjar',
  'bee', 'bee', 'swarm',
  'pot', 'pot', 'thorns', 'peel', 'grounds',
];

export const RELICS = {
  gloves: { name: 'Work Gloves', icon: 'gloves', text: 'Tools deal +2' },
  goldcan: { name: 'Golden Can', icon: 'goldcan', text: 'Water grows +1 more' },
  chime: { name: 'Wind Chime', icon: 'chime', text: 'Wind turns draw +1 more' },
  beehive: { name: 'Pocket Hive', icon: 'hive', text: 'Bees deal +3' },
  bin: { name: 'Compost Bin', icon: 'bin', text: 'Compost also heals 3' },
  apron: { name: 'Thorn Apron+', icon: 'apron', text: 'Start duels: thorns 3' },
  boots: { name: 'Mud Boots', icon: 'boots', text: '+6 max HP, heal 6' },
  lantern: { name: 'Sun Lantern', icon: 'sunlamp', text: 'Every 3rd turn +1 Sun' },
};

export const DRAFT_POOL = [
  { kind: 'card', id: 'pumpkin' }, { kind: 'card', id: 'swarm' },
  { kind: 'card', id: 'trellis' }, { kind: 'card', id: 'feast' },
  { kind: 'card', id: 'tonic' }, { kind: 'card', id: 'saw' },
  { kind: 'relic', id: 'gloves' }, { kind: 'relic', id: 'goldcan' },
  { kind: 'relic', id: 'chime' }, { kind: 'relic', id: 'beehive' },
  { kind: 'relic', id: 'bin' }, { kind: 'relic', id: 'apron' },
  { kind: 'relic', id: 'boots' }, { kind: 'relic', id: 'lantern' },
];

export const COMBOS = {
  pollination: { name: 'POLLINATION!', text: 'Bee + bloom: +6 damage' },
  raindance: { name: 'RAIN DANCE!', text: 'Seed + water: draw 1' },
  compost: { name: 'COMPOST!', text: 'Junk becomes Sun + a card' },
  fullbloom: { name: 'FULL BLOOM!', text: 'All 3 beds: +12 damage' },
};
