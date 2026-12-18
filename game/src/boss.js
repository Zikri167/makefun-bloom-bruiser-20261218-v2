// Boss behaviour: a fixed, readable intent cycle the player can counter.
import { BOSSES } from './config.js';

export function makeBoss(index, difficulty) {
  const def = BOSSES[index];
  const hp = Math.round(def.hp * difficulty.bossHp);
  return {
    def, index, hp, maxHp: hp, shield: 0, poison: 0,
    intentAt: 0, intent: scaleIntent(def.pattern[0], difficulty),
  };
}
export function scaleIntent(raw, difficulty) {
  const value = raw.kind === 'chomp' ? Math.round(raw.value * difficulty.bossHit) : raw.value;
  return { kind: raw.kind, label: raw.label, value };
}
export function advanceIntent(boss, difficulty) {
  boss.intentAt = (boss.intentAt + 1) % boss.def.pattern.length;
  boss.intent = scaleIntent(boss.def.pattern[boss.intentAt], difficulty);
  return boss.intent;
}
export function intentHint(intent) {
  switch (intent.kind) {
    case 'chomp': return `Counter: shield up or finish it first`;
    case 'spore': return `Counter: race it — poison ticks each turn`;
    case 'smash': return `Counter: bloom a bed before it stomps`;
    case 'guard': return `Counter: poison slips past shield`;
    case 'heal': return `Counter: burst it down this turn`;
    default: return '';
  }
}
export function intentIcon(kind) {
  return { chomp: 'fang', spore: 'spore', smash: 'boot', guard: 'leafshield', heal: 'heart' }[kind] || 'fang';
}
