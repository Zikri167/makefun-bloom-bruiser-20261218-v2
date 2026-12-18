// Boot: wire state, rendering, input and sound; ?shot= stages screenshots.
import { makeRng, seedFromQuery } from './random.js';
import { endTurn, needsBed, newCampaign, pickDraft, playCard, startCampaign } from './world.js';
import { render } from './render.js';
import { bindInput } from './input.js';
import { isMuted, setMuted, sfx } from './audio.js';
import { stageShot } from './shots.js';
import { CARDS } from './cards.js';

const root = document.getElementById('game');
const params = new URLSearchParams(location.search);
const shot = params.get('shot');
let state = newCampaign(makeRng(seedFromQuery(location.search)));
const ui = { selected: null, help: false, paused: false, muted: false, shake: false };
let lastShake = 0;

function draw() {
  ui.shake = state.shake !== lastShake;
  lastShake = state.shake;
  root.innerHTML = render(state, ui);
  document.getElementById('status').textContent =
    state.screen === 'duel'
      ? `Turn ${state.turn}. You ${state.player.hp} HP, ${state.boss.def.name} ${state.boss.hp} HP, Sun ${state.sun}.`
      : `Bloom and Bruiser: ${state.screen} screen.`;
}
function soundFor(cardId) {
  const type = CARDS[cardId]?.type;
  if (type === 'seed') sfx.plant();
  else if (type === 'water') sfx.water();
  else if (type === 'bee') sfx.bee();
  else if (type === 'tool') sfx.hit();
  else sfx.play();
  if (state.banner) sfx.combo();
  if (state.screen === 'draft' || state.screen === 'champion') sfx.win();
  if (state.screen === 'loss') sfx.loss();
}
function tryPlay(index) {
  if (ui.paused || state.screen !== 'duel') return;
  const id = state.deck.hand[index];
  if (id === undefined) return;
  if (needsBed(state, index)) {
    ui.selected = ui.selected === index ? null : index;
    sfx.click();
    draw();
    return;
  }
  if (playCard(state, index)) { ui.selected = null; soundFor(id); }
  else sfx.click();
  draw();
}
const actions = {
  playCard: tryPlay,
  pickBed(bed) {
    if (ui.selected === null || ui.paused) return;
    const id = state.deck.hand[ui.selected];
    if (playCard(state, ui.selected, bed)) { soundFor(id); ui.selected = null; }
    draw();
  },
  pickDraft(index) { if (pickDraft(state, index)) sfx.bloom(); draw(); },
  setDifficulty(id) {
    const fresh = newCampaign(makeRng(seedFromQuery(location.search)), id);
    fresh.relics = state.relics;
    state = fresh;
    sfx.click();
    draw();
  },
  button(name) {
    if (name === 'start' || (name === 'confirm' && state.screen === 'title')) {
      startCampaign(state); sfx.bloom();
    } else if (name === 'end' && state.screen === 'duel' && !ui.paused) {
      ui.selected = null;
      endTurn(state);
      if (state.screen === 'loss') sfx.loss();
      else if (state.screen !== 'duel') sfx.win();
      else sfx.hurt();
    } else if (name === 'restart') {
      const difficulty = state.difficulty.id;
      state = newCampaign(makeRng((Math.random() * 1e9) >>> 0), difficulty);
      ui.selected = null; ui.paused = false; ui.help = false;
      startCampaign(state);
      sfx.bloom();
    } else if (name === 'mute') {
      ui.muted = !isMuted();
      setMuted(ui.muted);
    } else if (name === 'pause') ui.paused = !ui.paused;
    else if (name === 'help') ui.help = !ui.help;
    else if (name === 'cancel') { ui.selected = null; ui.help = false; }
    else if (name === 'confirm' && state.screen === 'draft') pickDraft(state, 0);
    draw();
  },
};

function fitStage() {
  const scale = Math.min(innerWidth / 1280, innerHeight / 720);
  root.style.transform = `scale(${scale})`;
}
addEventListener('resize', fitStage);
fitStage();
bindInput(root, actions);
if (shot) {
  stageShot(state, shot);
  document.body.classList.add('shot-freeze');
  draw();
  requestAnimationFrame(() => { window.__shotReady = true; });
} else {
  draw();
}
window.__bloom = { get state() { return state; }, actions };
