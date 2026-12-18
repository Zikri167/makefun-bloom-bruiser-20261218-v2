// Draw pile, hand and discard pile, with reshuffle when the pile runs out.
export function buildDeck(rng, cardIds) {
  return { drawPile: rng.shuffle(cardIds), hand: [], discardPile: [] };
}
export function drawCards(rng, deck, count) {
  let drawn = 0;
  while (drawn < count) {
    if (deck.drawPile.length === 0) {
      if (deck.discardPile.length === 0) break;
      deck.drawPile = rng.shuffle(deck.discardPile);
      deck.discardPile = [];
    }
    deck.hand.push(deck.drawPile.pop());
    drawn++;
  }
  return drawn;
}
export function discardHand(deck) {
  deck.discardPile.push(...deck.hand);
  deck.hand = [];
}
export function takeFromHand(deck, index) {
  const [id] = deck.hand.splice(index, 1);
  deck.discardPile.push(id);
  return id;
}
