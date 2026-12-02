
# Retrieval Metrics Mini Project

## 1. Project Overview

This project evaluates two search systems:
- Keyword Search
- Semantic Search

The evaluation uses two metrics:
- Mean Reciprocal Rank (MRR)
- Recall@10

The program evaluates 10 queries using the provided test-set.csv and search-results.json files.

## 2. Results

| Query | Keyword rank | Semantic rank |
|---|---|---|
| my redis cache keeps showing old data | 8 | 1 |
| how do I add semantic search to a table I already have | miss | 2 |
| redis or memcached for caching | 1 | 2 |
| why did my query get slower after I added an index | miss | 1 |
| what does ACID actually guarantee | 2 | 1 |
| how do I keep my postgres online while changing the schema | 6 | 3 |
| my background jobs stop after every deploy | miss | 2 |
| how do I let my database accept more writes per second | 4 | 1 |
| sql or nosql for a new product | 1 | 3 |
| why does my redis memory keep climbing | miss | 2 |
| **Summary** | **MRR 0.30 · Recall@10 0.60** | **MRR 0.67 · Recall@10 1.00** |

## 3. Interpretation

Semantic search performs better overall than keyword search because it achieves a higher MRR of 0.67 and Recall@10 of 1.00, compared with keyword search's MRR of 0.30 and Recall@10 of 0.60. Keyword search performs better on the queries "redis or memcached for caching" and "sql or nosql for a new product" because these queries contain specific technical keywords that match relevant posts directly. Semantic search performs better on the remaining eight queries because it can identify the meaning and intent behind different ways of expressing a technical problem. This makes semantic search more effective when users describe problems using natural language rather than exact technical terms. A team would still keep keyword search because it can provide precise results for queries containing specific terms, while semantic search handles meaning-based queries more effectively.

## 4. Conclusion

This experiment shows that semantic search provides better overall retrieval performance on the given test set. However, combining keyword and semantic search could provide more reliable search results by using the strengths of both approaches.
