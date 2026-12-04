# Retrieval Metrics Mini Project

## Evaluation Results

| Query | Keyword Rank | Semantic Rank |
|---|---:|---:|
| my redis cache keeps showing old data | 8 | 1 |
| how do I add semantic search to a table I already have | miss | 2 |
| redis or memcached for caching | 1 | 1 |
| why did my query get slower after I added an index | miss | 1 |
| what does ACID actually guarantee | 2 | 1 |
| how do I keep my postgres online while changing the schema | 6 | 3 |
| my background jobs stop after every deploy | miss | 2 |
| how do I let my database accept more writes per second | 4 | 1 |
| sql or nosql for a new product | 1 | 3 |
| why does my redis memory keep climbing | miss | 2 |
| **Summary** | **MRR: 0.30, Recall@10: 0.60** | **MRR: 0.67, Recall@10: 1.00** |

## Interpretation

Semantic search performed better overall, achieving a higher MRR of 0.67 and Recall@10 of 1.00. Keyword search performed better for the query "sql or nosql for a new product" because it ranked the correct result first, while semantic search ranked it third. Semantic search performed better on queries about Redis cache issues, adding semantic search, database indexing, ACID, PostgreSQL schema changes, background jobs, and database write performance. These queries often describe problems in natural language rather than using exact technical keywords. The Redis or Memcached query was a tie, with both systems ranking the correct result first. A team should keep both systems because keyword search is useful for exact terms, while semantic search understands the meaning behind differently worded queries.