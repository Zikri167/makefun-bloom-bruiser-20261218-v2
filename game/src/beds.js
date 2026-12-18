// The three flowerbeds: seeds sit, grow a stage each turn, then bloom.
import { BED_COUNT } from './config.js';
import { CARDS } from './cards.js';

export function emptyBeds() {
  return Array.from({ length: BED_COUNT }, () => null);
}
export function plantSeed(beds, index, cardId) {
  const card = CARDS[cardId];
  beds[index] = { cardId, stage: 0, need: card.need, power: card.bloom, name: card.name.replace(' Seed', '') };
  return beds[index];
}
export function filledBeds(beds) {
  return beds.filter(Boolean).length;
}
export function bloomedBeds(beds) {
  return beds.filter((b) => b && b.stage >= b.need).length;
}
// Grow every bed; returns the beds that bloomed from this growth.
export function growBeds(beds, amount) {
  const bloomed = [];
  beds.forEach((bed, i) => {
    if (!bed || amount <= 0) return;
    const was = bed.stage;
    bed.stage = Math.min(bed.need, bed.stage + amount);
    if (was < bed.need && bed.stage >= bed.need) bloomed.push(i);
  });
  return bloomed;
}
export function clearBed(beds, index) {
  const bed = beds[index];
  beds[index] = null;
  return bed;
}
export function stageLabel(bed) {
  if (!bed) return 'empty bed';
  if (bed.stage >= bed.need) return 'BLOOMING!';
  return `growing ${bed.stage}/${bed.need}`;
}
