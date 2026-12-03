
const fs = require('fs');

// --- 1. Load the inputs --------------------------------
function loadTestSet(path) {
  const lines = fs.readFileSync(path, 'utf8').trim().split('\n').slice(1);
  return lines.map(line => {
    const [query, ids] = line.split(',');
    return { query, correctIds: ids.split(';').map(Number) };
  });
}

const testSet = loadTestSet('test-set.csv');

const results = JSON.parse(
  fs.readFileSync('search-results.json', 'utf8')
);

// --- 2. Reciprocal Rank --------------------------------
function reciprocalRank(rankedIds, correctIds) {
  const rank = rankOf(rankedIds, correctIds);
  return rank === null ? 0 : 1 / rank;
}

// Helper: find the rank of the first correct result
function rankOf(rankedIds, correctIds) {
  const index = rankedIds.findIndex(id =>
    correctIds.includes(Number(id))
  );

  return index === -1 ? null : index + 1;
}

// --- 3. Run the evaluation loop ------------------------
let keywordTotalRR = 0;
let semanticTotalRR = 0;

let keywordHits = 0;
let semanticHits = 0;

const rows = [];

for (const item of testSet) {
  const queryResults = results[item.query];

  const keywordRanked = queryResults.keyword;
  const semanticRanked = queryResults.semantic;

  const keywordRR = reciprocalRank(keywordRanked, item.correctIds);
  const semanticRR = reciprocalRank(semanticRanked, item.correctIds);

  keywordTotalRR += keywordRR;
  semanticTotalRR += semanticRR;

  if (keywordRR > 0) keywordHits++;
  if (semanticRR > 0) semanticHits++;

  rows.push({
    query: item.query,
    keywordRank: rankOf(keywordRanked, item.correctIds),
    semanticRank: rankOf(semanticRanked, item.correctIds)
  });
}

const totalQueries = testSet.length;

const keywordMRR = keywordTotalRR / totalQueries;
const semanticMRR = semanticTotalRR / totalQueries;

const keywordRecall = keywordHits / totalQueries;
const semanticRecall = semanticHits / totalQueries;

// --- 4. Print markdown comparison table ----------------
console.log('| Query | Keyword Rank | Semantic Rank |');
console.log('|---|---:|---:|');

for (const row of rows) {
  console.log(
    `| ${row.query} | ${row.keywordRank ?? 'miss'} | ${row.semanticRank ?? 'miss'} |`
  );
}

console.log(
  `| **Summary** | **MRR: ${keywordMRR.toFixed(2)}, Recall@10: ${keywordRecall.toFixed(2)}** | **MRR: ${semanticMRR.toFixed(2)}, Recall@10: ${semanticRecall.toFixed(2)}** |`
);
