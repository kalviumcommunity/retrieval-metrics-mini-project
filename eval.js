
const fs = require('fs');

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

// 2. Load search results
const results = JSON.parse(
  fs.readFileSync('search-results.json', 'utf8')
);

// 3. Calculate Reciprocal Rank
function reciprocalRank(rankedIds, correctIds) {
  for (let i = 0; i < rankedIds.length; i++) {
    if (correctIds.includes(rankedIds[i])) {
      return 1 / (i + 1);
    }
  }

  return 0;
}

// 4. Find the rank of the first correct answer
function rankOf(rankedIds, correctIds) {
  for (let i = 0; i < rankedIds.length; i++) {
    if (correctIds.includes(rankedIds[i])) {
      return i + 1;
    }
  }

  return null;
}

// 5. Run the evaluation loop
const keywordRRs = [];
const semanticRRs = [];

let keywordHits = 0;
let semanticHits = 0;

const rows = [];

for (const { query, correctIds } of testSet) {
  const keyword = results[query].keyword;
  const semantic = results[query].semantic;

  const keywordRR = reciprocalRank(keyword, correctIds);
  const semanticRR = reciprocalRank(semantic, correctIds);

  keywordRRs.push(keywordRR);
  semanticRRs.push(semanticRR);

  if (keywordRR > 0) keywordHits++;
  if (semanticRR > 0) semanticHits++;

  rows.push({
    query,
    keywordRank: rankOf(keyword, correctIds) ?? 'miss',
    semanticRank: rankOf(semantic, correctIds) ?? 'miss'
  });
}

// 6. Calculate MRR
const mean = arr =>
  arr.reduce((sum, value) => sum + value, 0) / arr.length;

const keywordMRR = mean(keywordRRs);
const semanticMRR = mean(semanticRRs);

// 7. Calculate Recall@10
const keywordRecall = keywordHits / testSet.length;
const semanticRecall = semanticHits / testSet.length;

// 8. Print Markdown comparison table
console.log('| Query | Keyword rank | Semantic rank |');
console.log('|---|---|---|');

for (const row of rows) {
  console.log(
    `| ${row.query} | ${row.keywordRank} | ${row.semanticRank} |`
  );
}

// 9. Print summary
console.log(
  `| **Summary** | **MRR ${keywordMRR.toFixed(2)} · Recall@10 ${keywordRecall.toFixed(2)}** | **MRR ${semanticMRR.toFixed(2)} · Recall@10 ${semanticRecall.toFixed(2)}** |`
);
