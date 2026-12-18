// Mouse and keyboard controls: click or number keys play cards,
// Q/W/E choose a flowerbed for a seed, Space ends the turn.
export function bindInput(root, actions) {
  root.addEventListener('click', (event) => {
    const card = event.target.closest('[data-card]');
    if (card && card.dataset.card !== '') { actions.playCard(Number(card.dataset.card)); return; }
    const bed = event.target.closest('[data-bed]');
    if (bed) { actions.pickBed(Number(bed.dataset.bed)); return; }
    const draft = event.target.closest('[data-draft]');
    if (draft) { actions.pickDraft(Number(draft.dataset.draft)); return; }
    const diff = event.target.closest('[data-diff]');
    if (diff) { actions.setDifficulty(diff.dataset.diff); return; }
    const btn = event.target.closest('[data-action]');
    if (btn) actions.button(btn.dataset.action);
  });
  window.addEventListener('keydown', (event) => {
    const key = event.key.toLowerCase();
    if (key >= '1' && key <= '8') actions.playCard(Number(key) - 1);
    else if (key === 'q') actions.pickBed(0);
    else if (key === 'w') actions.pickBed(1);
    else if (key === 'e') actions.pickBed(2);
    else if (key === ' ' || key === 'spacebar') { event.preventDefault(); actions.button('end'); }
    else if (key === 'enter') actions.button('confirm');
    else if (key === 'r') actions.button('restart');
    else if (key === 'm') actions.button('mute');
    else if (key === 'p') actions.button('pause');
    else if (key === 'h') actions.button('help');
    else if (key === 'escape') actions.button('cancel');
  });
}
