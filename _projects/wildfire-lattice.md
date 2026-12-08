---
layout: project
title: "Modeling Wildfire Spread Through a Lattice Forest"
short: "Wildfire spread on a lattice"
order: 4
when: "February 2026"
course: "ES_APPM 395, Northwestern University"
type: "Simulation study"
summary: "A lattice-based simulation explores how forest density and ignition probability shape wildfire spread."
tags:
  - Simulation
  - Wildfire
zoomable: true
previews:
  - src: "/assets/images/work/esam395-wildfire-spread.webp"
    label: "Fire spread and ignition probability"
    alt: "Two plots showing burned-tree counts by forest density and a heatmap of burned forest sites by tree and ignition probability."
---

## Overview

This project investigates how forest connectivity and ignition probability affect the size of a simulated wildfire. It represents a forest as a square lattice in which each site is either occupied by a tree or empty.

## Method

The model uses an eight-neighbor (Moore) neighborhood, allowing fire to spread to diagonally adjacent trees. It varies tree density and the probability that a neighboring tree ignites, then measures the burned cluster over repeated trials. A 50-by-50 grid was used after checking that larger grids did not substantially change the results.

## Findings

The forest's structural percolation threshold is approximately 0.407: below it, connected tree clusters tend to remain limited; above it, a large connected cluster can form. Fire spread also depends on ignition probability. Lower ignition probability pushes the transition to larger tree densities, while a highly ignitable forest can sustain large fires soon after connectivity emerges.

## Limitations

This is a deliberately simplified lattice model, not a forecast of a real fire. It omits weather, terrain, vegetation differences, and fire suppression. Its results isolate the effects of connectivity and ignition probability under the model's assumptions.
