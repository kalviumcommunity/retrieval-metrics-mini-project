Retrieval Metrics Evaluation

Project Overview

This project evaluates and compares two search systems: Keyword Search and Semantic Search using Mean Reciprocal Rank (MRR) and Recall@10.

The evaluation uses a test set of 10 queries with their corresponding correct post IDs.

Evaluation Results

Query

Keyword rank

Semantic rank

my redis cache keeps showing old data

8

1

how do I add semantic search to a table I already have

miss

2

redis or memcached for caching

1

2

why did my query get slower after I added an index

miss

1

what does ACID actually guarantee

2

1

how do I keep my postgres online while changing the schema

6

3

my background jobs stop after every deploy

miss

2

how do I let my database accept more writes per second

4

1

sql or nosql for a new product

1

3

why does my redis memory keep climbing

miss

2

Summary

MRR 0.30 · Recall@10 0.60

MRR 0.67 · Recall@10 1.00

Interpretation

Semantic search performs better overall because it achieves a higher MRR of 0.67 and Recall@10 of 1.00 compared to keyword search, which achieves an MRR of 0.30 and Recall@10 of 0.60. Keyword search performs better for the queries "redis or memcached for caching" and "sql or nosql for a new product", where exact technical terms and comparisons help retrieve relevant posts. Semantic search performs better for queries describing problems, concepts, and situations in natural language because it understands the meaning behind the query rather than depending only on matching words. It successfully retrieves a correct result for all ten queries. However, a team would still keep keyword search because it can perform better for exact technical terms and specific keyword-based searches, complementing semantic search.

How to Run

Make sure Node.js is installed and run:

node eval.js

Project Files

eval.js – Calculates MRR and Recall@10 and prints the comparison table.

test-set.csv – Contains the evaluation queries and correct post IDs.

search-results.json – Contains the ranked results from both search systems.

posts-dataset.csv – Contains the original posts dataset.

Technologies Used

JavaScript

Node.js

CSV

JSON

Git and GitHub