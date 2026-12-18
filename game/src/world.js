// World state and rules: campaign of three duels, draft between them,
// Sun energy, seasons, combos, relics, poison/shield/thorns status.
import { BASE_SUN, BOSSES, DIFFICULTIES, HAND_SIZE, HEAL_BETWEEN_DUELS, PLAYER_MAX_HP, SEASONS } from './config.js';
import { CARDS, COMBOS, DRAFT_POOL, RELICS, STARTER_DECK } from './cards.js';
import { buildDeck, discardHand, drawCards, takeFromHand } from './deck.js';
import { bloomedBeds, clearBed, emptyBeds, filledBeds, growBeds, plantSeed } from './beds.js';
import { advanceIntent, makeBoss } from './boss.js';

export function newCampaign(rng, difficultyId = 'gardener') {
  const difficulty = DIFFICULTIES.find((d) => d.id === difficultyId) || DIFFICULTIES[1];
  return {
    screen: 'title', rng, difficulty,
    player: { hp: PLAYER_MAX_HP, maxHp: PLAYER_MAX_HP, shield: 0, thorns: 0, poison: 0 },
    boss: null, bossIndex: 0, deckIds: STARTER_DECK.slice(), deck: null,
    beds: emptyBeds(), relics: ['goldcan'], sun: BASE_SUN, turn: 1, seasonAt: 0,
    score: 0, log: [], banner: null, draft: [], lastEvent: '',
    stats: { dealt: 0, taken: 0, blooms: 0, combos: 0, cards: 0, turns: 0 },
    turnFlags: freshFlags(), shake: 0, flash: '',
  };
}
function freshFlags() {
  return { seeded: false, watered: false, beeAfterBloom: false, bloomed: 0 };
}
export function season(state) { return SEASONS[state.seasonAt % SEASONS.length]; }
export function hasRelic(state, id) { return state.relics.includes(id); }

export function startDuel(state, bossIndex) {
  state.bossIndex = bossIndex;
  state.boss = makeBoss(bossIndex, state.difficulty);
  state.deck = buildDeck(state.rng, state.deckIds);
  state.beds = emptyBeds();
  state.turn = 1; state.seasonAt = bossIndex;
  state.player.shield = 0; state.player.poison = 0;
  state.player.thorns = hasRelic(state, 'apron') ? 3 : 0;
  state.screen = 'duel';
  state.log = [`${state.boss.def.name} blocks the greenhouse door!`];
  state.banner = null;
  beginTurn(state, true);
  return state;
}
export function startCampaign(state) {
  state.player.hp = state.player.maxHp;
  state.score = 0;
  return startDuel(state, 0);
}

function beginTurn(state, first = false) {
  state.turnFlags = freshFlags();
  const s = season(state);
  state.sun = BASE_SUN + (s.id === 'sun' ? 1 : 0) + (hasRelic(state, 'lantern') && state.turn % 3 === 0 ? 1 : 0);
  if (!first) discardHand(state.deck);
  const draw = HAND_SIZE + (s.id === 'wind' ? 1 + (hasRelic(state, 'chime') ? 1 : 0) : 0);
  drawCards(state.rng, state.deck, Math.min(draw, 8));
  state.stats.turns++;
}

function say(state, line) {
  state.log.push(line);
  if (state.log.length > 4) state.log.shift();
  state.lastEvent = line;
}
function fireCombo(state, id) {
  state.banner = COMBOS[id];
  state.stats.combos++;
  state.score += 25;
  say(state, `${COMBOS[id].name} ${COMBOS[id].text}`);
}

export function hurtBoss(state, amount, why) {
  if (amount <= 0 || !state.boss) return 0;
  const blocked = Math.min(state.boss.shield, amount);
  state.boss.shield -= blocked;
  const dealt = amount - blocked;
  state.boss.hp -= dealt;
  state.stats.dealt += dealt;
  state.score += dealt * 2;
  if (dealt > 0) say(state, `${why} hits ${state.boss.def.name} for ${dealt}.`);
  if (state.boss.hp <= 0) winDuel(state);
  return dealt;
}
export function hurtPlayer(state, amount, why) {
  if (amount <= 0) return 0;
  const blocked = Math.min(state.player.shield, amount);
  state.player.shield -= blocked;
  const taken = amount - blocked;
  state.player.hp -= taken;
  state.stats.taken += taken;
  state.shake++;
  if (taken > 0) say(state, `${why} hits you for ${taken}.`);
  if (state.player.thorns > 0 && state.boss && state.boss.hp > 0) {
    state.boss.hp -= state.player.thorns;
    say(state, `Thorns bite back for ${state.player.thorns}.`);
    if (state.boss.hp <= 0) winDuel(state);
  }
  if (state.player.hp <= 0 && state.screen === 'duel') {
    state.player.hp = 0;
    state.screen = 'loss';
    say(state, 'The greenhouse wins this time…');
  }
  return taken;
}

function resolveBlooms(state, bloomedIdx) {
  for (const i of bloomedIdx) {
    const bed = state.beds[i];
    if (!bed) continue;
    const card = CARDS[bed.cardId];
    state.stats.blooms++;
    state.turnFlags.bloomed++;
    say(state, `${bed.name} BLOOMS for ${bed.power}!`);
    clearBed(state.beds, i);
    hurtBoss(state, bed.power, bed.name);
    if (card.bloomPoison) { state.boss.poison += card.bloomPoison; say(state, `Poison +${card.bloomPoison} on the boss.`); }
    if (card.bloomHeal) { state.player.hp = Math.min(state.player.maxHp, state.player.hp + card.bloomHeal); }
    if (state.screen !== 'duel') return;
  }
  if (state.turnFlags.bloomed >= 3) {
    fireCombo(state, 'fullbloom');
    hurtBoss(state, 12, 'Full Bloom');
  }
}
function growAll(state, amount) {
  const bloomed = growBeds(state.beds, amount);
  if (bloomed.length) resolveBlooms(state, bloomed);
  return bloomed;
}

export function canPlay(state, handIndex) {
  if (state.screen !== 'duel') return false;
  const id = state.deck.hand[handIndex];
  return id !== undefined && CARDS[id].cost <= state.sun;
}
export function needsBed(state, handIndex) {
  const id = state.deck.hand[handIndex];
  return id !== undefined && CARDS[id].type === 'seed';
}

export function playCard(state, handIndex, bedIndex = -1) {
  if (!canPlay(state, handIndex)) return false;
  const id = state.deck.hand[handIndex];
  const card = CARDS[id];
  if (card.type === 'seed') {
    if (bedIndex < 0 || state.beds[bedIndex]) return false;
  }
  state.sun -= card.cost;
  takeFromHand(state.deck, handIndex);
  state.stats.cards++;
  const s = season(state);

  if (card.type === 'seed') {
    plantSeed(state.beds, bedIndex, id);
    state.turnFlags.seeded = true;
    say(state, `Planted ${card.name} in bed ${bedIndex + 1}.`);
    if (state.turnFlags.watered) { /* water first still counts below */ }
  }
  if (card.grow) {
    const extra = card.type === 'water' && hasRelic(state, 'goldcan') ? 1 : 0;
    growAll(state, card.grow + extra);
    if (card.type === 'water') {
      if (state.turnFlags.seeded && !state.banner) { fireCombo(state, 'raindance'); drawCards(state.rng, state.deck, 1); }
      state.turnFlags.watered = true;
    }
  }
  if (card.dmg) {
    let dmg = card.dmg;
    if (card.type === 'tool' && hasRelic(state, 'gloves')) dmg += 2;
    if (card.type === 'bee') {
      if (hasRelic(state, 'beehive')) dmg += 3;
      if (s.id === 'wind') dmg += 3;
      dmg += (card.perBloom || 0) * Math.max(bloomedBeds(state.beds), state.turnFlags.bloomed);
      dmg += (card.perBed || 0) * filledBeds(state.beds);
      if (state.turnFlags.bloomed > 0) {
        fireCombo(state, 'pollination');
        dmg += 6;
      }
    }
    hurtBoss(state, dmg, card.name);
  }
  if (card.poison && state.boss) {
    state.boss.poison += card.poison;
    say(state, `${card.name}: poison ${card.poison} on ${state.boss.def.name}.`);
  }
  if (card.shield) { state.player.shield += card.shield; say(state, `Shield +${card.shield}.`); }
  if (card.thorns) { state.player.thorns += card.thorns; say(state, `Thorns +${card.thorns}.`); }
  if (card.heal) {
    state.player.hp = Math.min(state.player.maxHp, state.player.hp + card.heal);
    say(state, `You heal ${card.heal}.`);
  }
  if (card.compost) {
    state.sun += 1;
    drawCards(state.rng, state.deck, 1);
    if (hasRelic(state, 'bin')) state.player.hp = Math.min(state.player.maxHp, state.player.hp + 3);
    fireCombo(state, 'compost');
  }
  if (card.draw) drawCards(state.rng, state.deck, card.draw);
  return true;
}

export function endTurn(state) {
  if (state.screen !== 'duel') return;
  state.banner = null;
  // Beds grow at dusk; rain helps.
  const rainBonus = season(state).id === 'rain' ? 1 : 0;
  growAll(state, 1 + rainBonus);
  if (state.screen !== 'duel') return;
  // Poison ticks.
  if (state.boss.poison > 0) {
    const tick = state.boss.poison;
    state.boss.poison = Math.max(0, state.boss.poison - 1);
    say(state, `Poison ticks ${tick} on ${state.boss.def.name}.`);
    state.boss.hp -= tick; state.stats.dealt += tick; state.score += tick * 2;
    if (state.boss.hp <= 0) { winDuel(state); return; }
  }
  if (state.player.poison > 0) {
    const tick = state.player.poison;
    state.player.poison = Math.max(0, state.player.poison - 1);
    state.player.hp -= tick; state.stats.taken += tick;
    say(state, `Poison ticks ${tick} on you.`);
    if (state.player.hp <= 0) { state.player.hp = 0; state.screen = 'loss'; return; }
  }
  // Boss acts on its face-up intent.
  const intent = state.boss.intent;
  if (intent.kind === 'chomp') hurtPlayer(state, intent.value, intent.label);
  else if (intent.kind === 'spore') { state.player.poison += intent.value; say(state, `${intent.label}: poison ${intent.value} on you.`); }
  else if (intent.kind === 'guard') { state.boss.shield += intent.value; say(state, `${state.boss.def.name} gains ${intent.value} shield.`); }
  else if (intent.kind === 'heal') { state.boss.hp = Math.min(state.boss.maxHp, state.boss.hp + intent.value); say(state, `${state.boss.def.name} heals ${intent.value}.`); }
  else if (intent.kind === 'smash') {
    const filled = state.beds.map((b, i) => (b ? i : -1)).filter((i) => i >= 0);
    if (filled.length) {
      const at = filled[state.rng.int(filled.length)];
      say(state, `${intent.label} crushes bed ${at + 1}!`);
      clearBed(state.beds, at);
    } else hurtPlayer(state, 5, intent.label);
  }
  if (state.screen !== 'duel') return;
  advanceIntent(state.boss, state.difficulty);
  state.player.shield = 0;
  state.turn++;
  state.seasonAt++;
  state.score += 5;
  beginTurn(state);
}

function winDuel(state) {
  state.boss.hp = Math.max(0, state.boss.hp);
  state.score += 150 + state.player.hp * 3;
  say(state, `${state.boss.def.name} wilts! ${state.boss.def.wilted}`);
  if (state.bossIndex >= BOSSES.length - 1) {
    state.screen = 'champion';
    return;
  }
  const pool = DRAFT_POOL.filter((d) => d.kind === 'card' || !state.relics.includes(d.id));
  state.draft = state.rng.shuffle(pool).slice(0, 3);
  state.screen = 'draft';
}
export function pickDraft(state, index) {
  const pick = state.draft[index];
  if (!pick) return false;
  if (pick.kind === 'card') {
    state.deckIds.push(pick.id);
    say(state, `Drafted ${CARDS[pick.id].name} into your deck.`);
  } else {
    state.relics.push(pick.id);
    if (pick.id === 'boots') { state.player.maxHp += 6; state.player.hp += 6; }
    say(state, `Relic gained: ${RELICS[pick.id].name}.`);
  }
  state.player.hp = Math.min(state.player.maxHp, state.player.hp + HEAL_BETWEEN_DUELS);
  startDuel(state, state.bossIndex + 1);
  return true;
}
export function draftLabel(pick) {
  return pick.kind === 'card' ? CARDS[pick.id].name : RELICS[pick.id].name;
}
