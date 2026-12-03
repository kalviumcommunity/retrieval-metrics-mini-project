## Evaluation Results

### Comparison Table

| Query | Keyword rank | Semantic rank |
|---|---:|---:|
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

### Interpretation

Semantic search performs better overall than keyword search in both MRR and Recall@10. It achieves an MRR of 0.67 and Recall@10 of 1.00, compared to keyword search's MRR of 0.30 and Recall@10 of 0.60. Keyword search performs better on "redis or memcached for caching" and "sql or nosql for a new product" because these queries contain specific technical terms that match the documents directly. Semantic search wins on the remaining eight queries, particularly those involving symptoms, paraphrased questions, and descriptions of technical problems, because it understands the meaning and context of queries. A team would still retain keyword search because exact technical terms can sometimes be matched more effectively through keyword search, and combining both systems can improve retrieval quality.