// Rendering: bright greenhouse scene, huge characters, readable cards.
// One function per screen; the duel table shows every number that matters.
import { BOSSES, DIFFICULTIES, TYPE_STYLE } from './config.js';
import { CARDS, RELICS } from './cards.js';
import { bossSvg, gardenerSvg, iconSvg, plantSvg } from './art.js';
import { intentHint, intentIcon } from './boss.js';
import { stageLabel } from './beds.js';
import { canPlay, hasRelic, season } from './world.js';

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

export function cardHtml(id, opts = {}) {
  const card = CARDS[id];
  const style = TYPE_STYLE[card.type];
  const cls = ['card', `type-${card.type}`, opts.cls || '', opts.disabled ? 'cant' : '', opts.selected ? 'selected' : ''].join(' ');
  const sunPips = '●'.repeat(card.cost) || 'FREE';
  return `<button class="${cls}" data-card="${opts.index ?? ''}" style="--tc:${style.color};--ts:${style.soft}" ${opts.title ? `title="${esc(opts.title)}"` : ''}>
    <span class="cost" title="Sun cost">${card.cost}<small>☀</small></span>
    <span class="value">${card.value}</span>
    <span class="card-name">${esc(card.name)}</span>
    <span class="card-art">${iconSvg(card.icon, 'card-icon')}</span>
    <span class="card-text">${esc(card.text)}</span>
    <span class="card-type shape-${style.shape}">${style.name} · ${sunPips}</span>
    ${opts.key ? `<span class="keyhint">${opts.key}</span>` : ''}
  </button>`;
}

function hpBar(label, hp, max, cls) {
  const pct = Math.max(0, Math.min(100, (hp / max) * 100));
  return `<div class="hpbar ${cls}"><span class="hp-label">${esc(label)}</span>
    <span class="hp-track"><span class="hp-fill" style="width:${pct}%"></span></span>
    <span class="hp-num">♥ ${hp}/${max}</span></div>`;
}
function statusChips(who) {
  const chips = [];
  if (who.shield) chips.push(`<span class="chip shield">${iconSvg('shield', 'chip-icon')} ${who.shield}</span>`);
  if (who.poison) chips.push(`<span class="chip poison">${iconSvg('poison', 'chip-icon')} ${who.poison}</span>`);
  if (who.thorns) chips.push(`<span class="chip thorns">${iconSvg('thorns', 'chip-icon')} ${who.thorns}</span>`);
  return chips.join('');
}
function relicRow(state) {
  return `<div class="relics" title="Your relics">${state.relics.map((id) =>
    `<span class="relic" title="${esc(RELICS[id].name)}: ${esc(RELICS[id].text)}">${iconSvg(RELICS[id].icon, 'relic-icon')}<small>${esc(RELICS[id].name)}</small></span>`).join('')}</div>`;
}
function seasonDial(state) {
  const s = season(state);
  return `<div class="season season-${s.id}">${iconSvg(s.icon, 'season-icon')}
    <span><b>${s.name}</b><small>${esc(s.buff)}</small></span></div>`;
}

export function renderTitle(state, ui) {
  const fan = ['sunflower', 'bee', 'shears', 'can'].map((id, i) =>
    cardHtml(id, { cls: `fan fan-${i}` })).join('');
  const diffs = DIFFICULTIES.map((d) =>
    `<button class="diff ${state.difficulty.id === d.id ? 'on' : ''}" data-diff="${d.id}"><b>${d.name}</b><small>${d.blurb}</small></button>`).join('');
  return `<section class="screen title-screen">
    <div class="title-gardener">${gardenerSvg()}</div>
    <div class="title-main">
      <p class="kicker">A GREENHOUSE CARD DUEL · 3 BOSSES · DRAFT &amp; GROW</p>
      <h1>BLOOM <span>&amp;</span> BRUISER</h1>
      <p class="rules">☀ Spend Sun on tools, bees and guards.<br>
      🌱 Plant seeds in 3 beds — they grow, then BLOOM for big damage.<br>
      👁 The boss shows its next move. Counter it, draft a reward, duel on!</p>
      <div class="diffs">${diffs}</div>
      <button class="big-btn" data-action="start">▶ START DUEL 1 — SPROUT IMP</button>
      <p class="controls-hint">Mouse or keys 1–6 · Q/W/E beds · Space end turn · H help · M mute</p>
    </div>
    <div class="title-boss">${bossSvg('venus')}<p class="boss-caption">Madame Venus awaits…</p></div>
    <div class="title-fan">${fan}</div>
  </section>`;
}

export function renderDuel(state, ui) {
  const boss = state.boss;
  const intent = boss.intent;
  const beds = state.beds.map((bed, i) => `
    <button class="bed ${bed ? 'filled' : 'empty'} ${ui.selected !== null && !bed ? 'targetable' : ''}" data-bed="${i}">
      ${plantSvg(bed)}
      <span class="bed-soil"></span>
      <span class="bed-label">${bed ? `${esc(bed.name)} ${bed.stage}/${bed.need} · 💥${bed.power}` : `Bed ${i + 1} — plant here`}</span>
      <span class="keyhint">${'QWE'[i]}</span>
    </button>`).join('');
  const hand = state.deck.hand.map((id, i) => cardHtml(id, {
    index: i, key: i + 1, selected: ui.selected === i,
    disabled: !canPlay(state, i),
    title: CARDS[id].text,
  })).join('');
  const sunPips = Array.from({ length: Math.max(state.sun, 3) }, (_, i) =>
    `<span class="sunpip ${i < state.sun ? 'lit' : ''}">☀</span>`).join('');
  const banner = state.banner
    ? `<div class="combo-banner">✿ ${esc(state.banner.name)} <small>${esc(state.banner.text)}</small></div>` : '';
  const campaign = BOSSES.map((b, i) =>
    `<span class="camp ${i < state.bossIndex ? 'done' : i === state.bossIndex ? 'now' : ''}">${i < state.bossIndex ? '✓' : i + 1} ${esc(b.name)}</span>`).join('<span class="camp-arrow">➜</span>');
  return `<section class="screen duel-screen ${ui.shake ? 'shake' : ''}">
    <header class="topbar">
      <div class="campaign">${campaign}</div>
      <div class="score-box">SCORE <b>${state.score}</b></div>
      <div class="turn-box">TURN <b>${state.turn}</b></div>
      ${seasonDial(state)}
      <button class="icon-btn" data-action="help" title="Help (H)">?</button>
      <button class="icon-btn" data-action="mute" title="Mute (M)">${ui.muted ? '🔇' : '🔊'}</button>
      <button class="icon-btn" data-action="pause" title="Pause (P)">${ui.paused ? '▶' : '⏸'}</button>
    </header>
    ${banner}
    <div class="arena">
      <div class="fighter player-side">
        ${gardenerSvg(state.player.hp <= 12 ? 'hurt' : 'ready')}
        <div class="fighter-tag">YOU · the gardener</div>
        ${hpBar('HP', state.player.hp, state.player.maxHp, 'player')}
        <div class="chips">${statusChips(state.player)}</div>
        ${relicRow(state)}
      </div>
      <div class="middle">
        <div class="taunt">“${esc(boss.def.taunt)}”</div>
        <div class="beds">${beds}</div>
        <div class="log">${state.log.slice(-3).map((l) => `<p>${esc(l)}</p>`).join('')}</div>
      </div>
      <div class="fighter boss-side">
        <div class="intent" title="${esc(intentHint(intent))}">
          ${iconSvg(intentIcon(intent.kind), 'intent-icon')}
          <span><small>NEXT MOVE</small><b>${esc(intent.label)}${intent.value ? ` · ${intent.value}` : ''}</b>
          <small>${esc(intentHint(intent))}</small></span>
        </div>
        ${bossSvg(boss.def.id, boss.hp <= boss.maxHp * 0.3)}
        <div class="fighter-tag">${esc(boss.def.name)} · ${esc(boss.def.title)}</div>
        ${hpBar('HP', boss.hp, boss.maxHp, 'boss')}
        <div class="chips">${statusChips(boss)}</div>
      </div>
    </div>
    <footer class="handbar">
      <div class="pile draw-pile" title="Draw pile"><span class="pile-count">${state.deck.drawPile.length}</span><small>DRAW</small></div>
      <div class="sun-box"><div class="sunpips">${sunPips}</div><small>SUN ${state.sun}</small></div>
      <div class="hand">${hand || '<p class="no-cards">No cards — end the turn!</p>'}</div>
      <div class="pile discard-pile" title="Discard pile"><span class="pile-count">${state.deck.discardPile.length}</span><small>DISCARD</small></div>
      <button class="end-btn" data-action="end">END TURN ⏭<small>Space</small></button>
    </footer>
    ${ui.selected !== null ? `<div class="pick-bed">🌱 Pick a flowerbed (click or Q / W / E) — Esc cancels</div>` : ''}
    ${ui.help ? helpOverlay() : ''}
    ${ui.paused ? `<div class="overlay"><div class="panel"><h2>⏸ Paused</h2><p>The plants wait patiently.</p><button class="big-btn" data-action="pause">▶ RESUME (P)</button></div></div>` : ''}
  </section>`;
}

function helpOverlay() {
  return `<div class="overlay"><div class="panel help-panel"><h2>🌻 How to play</h2>
    <p><b>Goal:</b> wilt 3 bosses in a row. Draft a card or relic after each win.</p>
    <p><b>Sun ☀</b> refills each turn. <b>Seeds</b> grow in beds and bloom for big damage; <b>water</b> speeds them, <b>bees</b> cash in blooms, <b>guards</b> blunt the boss's shown move.</p>
    <p><b>Combos:</b> Pollination (bee after a bloom) · Rain Dance (seed + water) · Compost (junk → Sun) · Full Bloom (all 3 beds).</p>
    <p><b>Seasons</b> rotate Sun / Rain / Wind with a visible buff. Poison ticks past shield; thorns bite attackers.</p>
    <p><b>Keys:</b> 1–6 play card · Q/W/E bed · Space end turn · Enter confirm · R restart · M mute · P pause · H help</p>
    <button class="big-btn" data-action="help">GOT IT (H)</button></div></div>`;
}

function statsGrid(state) {
  const s = state.stats;
  const rows = [
    ['Final score', state.score], ['Damage dealt', s.dealt], ['Damage taken', s.taken],
    ['Blooms', s.blooms], ['Combos', s.combos], ['Cards played', s.cards], ['Turns', s.turns],
  ];
  return `<div class="stats">${rows.map(([k, v]) => `<div class="stat"><b>${v}</b><small>${k}</small></div>`).join('')}</div>`;
}

export function renderDraft(state, ui) {
  const picks = state.draft.map((pick, i) => {
    if (pick.kind === 'card') return `<div class="draft-pick">${cardHtml(pick.id, { cls: 'draft-card' })}
      <button class="pick-btn" data-draft="${i}">DRAFT CARD</button></div>`;
    const relic = RELICS[pick.id];
    return `<div class="draft-pick"><div class="relic-card">${iconSvg(relic.icon, 'relic-big')}
      <b>${esc(relic.name)}</b><p>${esc(relic.text)}</p><small>RELIC</small></div>
      <button class="pick-btn" data-draft="${i}">TAKE RELIC</button></div>`;
  }).join('');
  const next = BOSSES[state.bossIndex + 1];
  return `<section class="screen end-screen win-screen">
    <div class="petals" aria-hidden="true">${'<span>✿</span>'.repeat(14)}</div>
    <h1 class="end-title">🌻 ${esc(state.boss.def.name)} WILTS!</h1>
    <p class="end-sub">“${esc(state.boss.def.wilted)}” · You heal 10 · Next: <b>${esc(next.name)}</b>, ${esc(next.title)}</p>
    ${statsGrid(state)}
    <h2 class="draft-title">🎴 Draft 1 reward for the next duel</h2>
    <div class="draft-row">${picks}</div>
  </section>`;
}

export function renderChampion(state, ui) {
  return `<section class="screen end-screen win-screen">
    <div class="petals" aria-hidden="true">${'<span>✿</span>'.repeat(18)}</div>
    <div class="end-char">${gardenerSvg()}</div>
    <h1 class="end-title">🏆 GREENHOUSE CHAMPION!</h1>
    <p class="end-sub">All three bruisers wilted. The greenhouse blooms again — score ${state.score}.</p>
    ${statsGrid(state)}
    <button class="big-btn" data-action="restart">↻ PLAY AGAIN (R)</button>
  </section>`;
}

export function renderLoss(state, ui) {
  return `<section class="screen end-screen loss-screen">
    <div class="end-char wilted">${bossSvg(state.boss ? state.boss.def.id : 'venus')}</div>
    <h1 class="end-title">🥀 YOU WILTED…</h1>
    <p class="end-sub">${esc(state.boss ? state.boss.def.name : 'The boss')} keeps the greenhouse — for now. Score ${state.score}.</p>
    ${statsGrid(state)}
    <button class="big-btn" data-action="restart">↻ RETRY THE RUN (R)</button>
    <p class="controls-hint">Tip: plant early, water before the smash, shield the big chomp.</p>
  </section>`;
}

export function render(state, ui) {
  if (state.screen === 'title') return renderTitle(state, ui);
  if (state.screen === 'draft') return renderDraft(state, ui);
  if (state.screen === 'champion') return renderChampion(state, ui);
  if (state.screen === 'loss') return renderLoss(state, ui);
  return renderDuel(state, ui);
}
export { hasRelic };
