
import fs from 'fs';

// 1. Load the test set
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

// 2. Load the search results
const results = JSON.parse(
  fs.readFileSync('search-results.json', 'utf8')
);

// 3. Calculate Reciprocal Rank
function reciprocalRank(rankedIds, correctIds) {
  const index = rankedIds.findIndex(id =>
    correctIds.includes(Number(id))
  );

  if (index === -1) {
    return 0;
  }

  return 1 / (index + 1);
}

// 4. Find the rank of the first correct result
function rankOf(rankedIds, correctIds) {
  const index = rankedIds.findIndex(id =>
    correctIds.includes(Number(id))
  );

  if (index === -1) {
    return null;
  }

  return index + 1;
}

// 5. Initialize metric variables
let keywordTotalRR = 0;
let semanticTotalRR = 0;

let keywordHits = 0;
let semanticHits = 0;

const totalQueries = testSet.length;

// Store table rows
const tableRows = [];

// 6. Evaluate every query
for (const item of testSet) {

  const query = item.query;
  const correctIds = item.correctIds;

  // Get ranked results from both systems
  const keywordResults = results[query].keyword;
  const semanticResults = results[query].semantic;

  // Calculate reciprocal rank
  const keywordRR = reciprocalRank(
    keywordResults,
    correctIds
  );

  const semanticRR = reciprocalRank(
    semanticResults,
    correctIds
  );

  // Add reciprocal ranks to totals
  keywordTotalRR += keywordRR;
  semanticTotalRR += semanticRR;

  // Count successful queries
  if (keywordRR > 0) {
    keywordHits++;
  }

  if (semanticRR > 0) {
    semanticHits++;
  }

  // Find ranks for displaying the table
  const keywordRank = rankOf(keywordResults, correctIds);
  const semanticRank = rankOf(semanticResults, correctIds);

  // Display miss when no correct result is found
  tableRows.push({
    query,
    keywordRank: keywordRank ?? 'miss',
    semanticRank: semanticRank ?? 'miss'
  });
}

// 7. Calculate MRR
const keywordMRR = keywordTotalRR / totalQueries;
const semanticMRR = semanticTotalRR / totalQueries;

// 8. Calculate Recall@10
const keywordRecall = keywordHits / totalQueries;
const semanticRecall = semanticHits / totalQueries;

// 9. Print Markdown comparison table
console.log('| Query | Keyword rank | Semantic rank |');
console.log('|---|---|---|');

for (const row of tableRows) {
  console.log(
    `| ${row.query} | ${row.keywordRank} | ${row.semanticRank} |`
  );
}

// 10. Print summary
console.log(
  `| **Summary** | **MRR ${keywordMRR.toFixed(2)} · Recall@10 ${keywordRecall.toFixed(2)}** | **MRR ${semanticMRR.toFixed(2)} · Recall@10 ${semanticRecall.toFixed(2)}** |`
);
