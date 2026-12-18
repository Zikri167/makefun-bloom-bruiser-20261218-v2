// Screenshot staging: a greedy autopilot plays the real rules with a fixed
// seed until each scene is rich, then freezes it for the camera.
import { CARDS } from './cards.js';
import { canPlay, endTurn, needsBed, pickDraft, playCard, startCampaign, startDuel } from './world.js';

export function greedyTurn(state) {
  let guard = 0;
  while (state.screen === 'duel' && guard++ < 14) {
    const move = bestMove(state);
    if (!move) break;
    if (!playCard(state, move.index, move.bed)) break;
  }
}
function bestMove(state) {
  let best = null;
  state.deck.hand.forEach((id, index) => {
    if (!canPlay(state, index)) return;
    const card = CARDS[id];
    let score = (card.dmg || 0) + (card.shield || 0) * 0.7 + (card.poison || 0) * 2
      + (card.draw || 0) * 3 + (card.heal || 0);
    let bed = -1;
    if (card.type === 'seed') {
      bed = state.beds.findIndex((b) => !b);
      if (bed < 0) return;
      score = card.bloom * 0.85;
    }
    if (card.grow) score += state.beds.filter(Boolean).length * 6;
    if (card.compost) score += 7;
    if (card.type === 'bee') score += state.turnFlags.bloomed * 6 + state.beds.filter(Boolean).length * 3;
    if (state.boss.intent.kind === 'chomp' && card.shield) score += 6;
    if (!best || score > best.score) best = { index, bed, score };
  });
  return best && best.score > 0 ? best : null;
}

export function stageShot(state, shot) {
  if (shot === 'title') return state;
  if (shot === 'cover') {
    // Win duel 1 for real, draft, then fight Madame Venus to a rich mid-duel:
    // beds at mixed growth, a combo banner up, intent face-up, full hand.
    startCampaign(state);
    let turns = 0;
    while (state.screen === 'duel' && turns++ < 40) { greedyTurn(state); if (state.screen === 'duel') endTurn(state); }
    if (state.screen === 'draft') pickDraft(state, 0);
    turns = 0;
    while (state.screen === 'duel' && turns++ < 30) {
      if (state.turn >= 3) {
        // Gentle plays only: compost for the combo banner, plant one seed,
        // so the camera catches full beds and a full hand mid-decision.
        const compostAt = state.deck.hand.findIndex((id) => CARDS[id].compost);
        if (compostAt >= 0) playCard(state, compostAt);
        const seedAt = state.deck.hand.findIndex((id) => CARDS[id].type === 'seed' && CARDS[id].cost <= state.sun);
        const emptyBed = state.beds.findIndex((b) => !b);
        if (seedAt >= 0 && emptyBed >= 0) playCard(state, seedAt, emptyBed);
      }
      const filled = state.beds.filter(Boolean);
      const stages = new Set(filled.map((b) => b.stage));
      const rich = state.turn >= 3 && filled.length >= 3 && stages.size >= 2
        && state.deck.hand.length >= 6 && state.banner && state.boss.hp > 20;
      if (rich) break;
      greedyTurn(state);
      if (state.screen === 'duel') endTurn(state);
    }
    return state;
  }
  if (shot === 'win') {
    startCampaign(state);
    let turns = 0;
    while (state.screen === 'duel' && turns++ < 40) { greedyTurn(state); if (state.screen === 'duel') endTurn(state); }
    return state; // draft screen: win + reward choice
  }
  if (shot === 'loss') {
    startCampaign(state);
    startDuel(state, 2);
    let turns = 0;
    while (state.screen === 'duel' && turns++ < 60) endTurn(state); // never fight back
    return state;
  }
  return state;
}
