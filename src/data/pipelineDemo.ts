/** Small, synthetic records for the hero demo. Never presented as project data. */
export interface SampleRow {
  orderId: string;
  item: number;
  product: string | null;
  amount: number;
}

export const SAMPLE_ROWS: SampleRow[] = [
  { orderId: 'A101', item: 1, product: 'keyboard', amount: 120 },
  { orderId: 'A102', item: 1, product: 'monitor', amount: 480 },
  { orderId: 'A103', item: 1, product: 'mouse', amount: 65 },
  { orderId: 'A103', item: 1, product: 'mouse', amount: 65 },
  { orderId: 'A104', item: 1, product: null, amount: 90 },
  { orderId: 'A105', item: 1, product: 'cable', amount: 35 },
];

export function validateSample(rows: SampleRow[]) {
  const keys = new Set<string>();
  const accepted: SampleRow[] = [];
  let duplicates = 0;
  let incomplete = 0;

  for (const row of rows) {
    if (!row.product || !row.orderId || !Number.isFinite(row.amount) || row.amount < 0) {
      incomplete++;
      continue;
    }
    const key = JSON.stringify([row.orderId, row.item]);
    if (keys.has(key)) {
      duplicates++;
      continue;
    }
    keys.add(key);
    accepted.push(row);
  }

  return { accepted, duplicates, incomplete };
}

export const SAMPLE_RESULT = validateSample(SAMPLE_ROWS);
