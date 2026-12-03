+++
title = "Breakdown"
description = "An open engine for building metric trees and running root cause analysis over them."

[extra]
kind = "Open engine for metric trees"
image = "/images/breakdown_mrr_tree.png"
image_alt = "A metric tree for Net New Monthly Recurring Revenue rendered in Breakdown"

[[extra.links]]
label = "Breakdown on GitHub"
url = "https://github.com/PolycultureResearch/breakdown"

[[extra.links]]
label = "Read the introduction"
url = "/posts/introducing-breakdown/"
style = "secondary"
+++

Breakdown models your business metrics as a causal graph, called a metric tree, and uses it to work out why a number moved. I built it for my own client work, after too many late nights running the same search by hand in a SQL console.

## What it does

- **Draws the tree.** You define your metrics and the relationships between them in YAML, and Breakdown renders the tree in a browser.
- **Finds root causes.** When a metric changes, Breakdown walks upstream and attributes the change to each metric that could have caused it.
- **Slices the change.** Name the dimensions worth slicing, like region or plan tier, and it ranks each slice by how much more of the change it carries than its size predicts.
- **Runs what-if scenarios.** See how a change in one metric could affect the metrics downstream of it.

## How it works

Some relationships between metrics are formulas, like revenue equals order count times average order value. Breakdown decomposes those exactly, using Shapley value attribution.

Other relationships are probabilistic, like support ticket volume pushing up churn a few weeks later. Breakdown learns those from your time series data with Bayesian structural time series models. You get a distribution over each effect, not a single estimate.

It reads metrics from the dbt Semantic Layer, and includes an MCP server so an AI assistant can run the analysis for you.

## Try it

Breakdown needs Python 3.11 or newer.

```bash
pip install metric-breakdown
breakdown serve
```

The [first tree tutorial](https://github.com/PolycultureResearch/breakdown/blob/main/docs/first-tree-tutorial.md) walks through building a tree from scratch. For the reasoning behind the project, read [Introducing Breakdown](/posts/introducing-breakdown/).
