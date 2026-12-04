// Figures for the creator deck:
// 1 C.Coin = Rp10.000. The creator's first regular drop pays 100% to the
// creative side, split equally with an illustrator. Later drops pay 30%
// (15% each with an illustrator), ceiled per recipient. Resale royalty 7,5% (5% each) ceiled;
// a Seed C.Card sale keeps a 15% fee, ceiled, and pays no separate royalty;
// with an illustrator collaborator the fee is two 7,5% parts, each ceiled
// (splitSeedFeeCcoin, 90_research/30_creator_seed_card.md).
// Integer arithmetic avoids float drift (0.075 is not exact in binary).

export const RATE_IDR = 10_000;

export const PRIMARY_PRICE = 30;

function primaryRate(initial, collab) {
  const creatorPool = initial ? 100 : 30;
  return collab ? creatorPool / 2 : creatorPool;
}

export const primaryShare = (price, collab = false) => Math.ceil((price * primaryRate(false, collab)) / 100);

export function primaryExample({ initial, collab }) {
  const rate = primaryRate(initial, collab);
  const share = initial ? PRIMARY_PRICE * rate / 100 : primaryShare(PRIMARY_PRICE, collab);
  return { rate, share, platform: PRIMARY_PRICE - share * (collab ? 2 : 1) };
}

export const royalty = (price, collab = false) => Math.ceil((price * (collab ? 50 : 75)) / 1000);

export const seedFee = (price, collab = false) =>
  collab ? 2 * Math.ceil((price * 75) / 1000) : Math.ceil((price * 15) / 100);

const idr = new Intl.NumberFormat('id-ID', { maximumFractionDigits: 0 });

export const rp = (ccoin) => `Rp${idr.format(ccoin * RATE_IDR)}`;

export const num = (value) => idr.format(value);
