
const fs = require('fs');

// --- 1. Load the inputs ------------------------------------

function loadTestSet(path) {
  const lines = fs.readFileSync(path, 'utf8').trim().split('\n').slice(1);

  return lines.map(line => {
    const [query, ids] = line.split(',');

    return {
      query,
      correctIds: ids.split(';').map(Number)
    };
  });
}

const testSet = loadTestSet('test-set.csv');

const results = JSON.parse(
  fs.readFileSync('search-results.json', 'utf8')
);

// --- 2. Reciprocal Rank ------------------------------------

// Returns 1 / rank of the first correct result.
// Returns 0 if no correct result is found.

function reciprocalRank(rankedIds, correctIds) {
  const index = rankedIds.findIndex(id =>
    correctIds.includes(id)
  );

  if (index === -1) {
    return 0;
  }

  return 1 / (index + 1);
}

// Returns the actual 1-based rank.
// Returns null if the correct result is missing.

function rankOf(rankedIds, correctIds) {
  const index = rankedIds.findIndex(id =>
    correctIds.includes(id)
  );

  if (index === -1) {
    return null;
  }

  return index + 1;
}

// --- 3. Run the evaluation loop ----------------------------

const keywordRR = [];
const semanticRR = [];

let keywordHits = 0;
let semanticHits = 0;

const tableRows = [];

for (const test of testSet) {

  const query = test.query;
  const correctIds = test.correctIds;

  const keywordResults = results[query].keyword;
  const semanticResults = results[query].semantic;

  // Calculate Reciprocal Rank for both systems

  const keywordScore = reciprocalRank(
    keywordResults,
    correctIds
  );

  const semanticScore = reciprocalRank(
    semanticResults,
    correctIds
  );

  // Store reciprocal rank values

  keywordRR.push(keywordScore);
  semanticRR.push(semanticScore);

  // Count successful queries (hits)

  if (keywordScore > 0) {
    keywordHits++;
  }

  if (semanticScore > 0) {
    semanticHits++;
  }

  // Find actual result positions

  const keywordRank = rankOf(
    keywordResults,
    correctIds
  );

  const semanticRank = rankOf(
    semanticResults,
    correctIds
  );

  // Store results for the Markdown table

  tableRows.push({
    query,
    keywordRank,
    semanticRank
  });
}

// --- 4. Calculate MRR and Recall@10 ------------------------

const totalQueries = testSet.length;

// Mean Reciprocal Rank

const keywordMRR =
  keywordRR.reduce((sum, value) => sum + value, 0)
  / totalQueries;

const semanticMRR =
  semanticRR.reduce((sum, value) => sum + value, 0)
  / totalQueries;

// Recall@10

const keywordRecall = keywordHits / totalQueries;

const semanticRecall = semanticHits / totalQueries;

// --- 5. Print Markdown comparison table --------------------

console.log('| Query | Keyword rank | Semantic rank |');
console.log('|---|---|---|');

for (const row of tableRows) {

  const keyword = row.keywordRank ?? 'miss';
  const semantic = row.semanticRank ?? 'miss';

  console.log(
    `| ${row.query} | ${keyword} | ${semantic} |`
  );
}

// --- 6. Print Summary ---------------------------------------

console.log(
  `| **Summary** | **MRR ${keywordMRR.toFixed(2)} · Recall@10 ${keywordRecall.toFixed(2)}** | **MRR ${semanticMRR.toFixed(2)} · Recall@10 ${semanticRecall.toFixed(2)}** |`
);
