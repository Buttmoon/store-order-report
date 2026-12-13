// Synthetic order events. Each amount is the full order value in cents.
export const events = [
  ['01', 1, 'Market', 'open', 1290],
  ['02', 1, 'River', 'paid', 499],
  ['01', 2, 'Market', 'paid', 1290],
  ['03', 1, 'River', 'paid', 950],
  ['04', 1, 'Market', 'open', 650],
  ['03', 2, 'River', 'refunded', 950],
  ['05', 1, 'Market', 'paid', 810],
];

export function summarize(input, store = 'All') {
  const versions = new Map();
  const current = new Map();
  for (const [id, revision, shop, status, cents] of input) {
    if (!id || !shop || !Number.isSafeInteger(revision) || revision < 1 ||
        !Number.isSafeInteger(cents) || cents < 0 ||
        !['open', 'paid', 'refunded'].includes(status)) {
      throw new TypeError('Invalid order event');
    }
    const key = JSON.stringify([id, revision]);
    const payload = JSON.stringify([shop, status, cents]);
    if (versions.has(key) && versions.get(key) !== payload) {
      throw new Error('Conflicting order revision');
    }
    versions.set(key, payload);
    if ((current.get(id)?.revision ?? 0) < revision) {
      current.set(id, {id, revision, shop, status, cents});
    }
  }
  const rows = [...current.values()].filter(r => store === 'All' || r.shop === store);
  const total = rows.reduce((sum, r) => sum + (r.status === 'paid' ? r.cents : 0), 0);
  if (!Number.isSafeInteger(total)) throw new RangeError('Total outside safe range');
  return {rows, total};
}
