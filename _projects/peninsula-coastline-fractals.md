---
layout: project
title: "Fractal Dimensions of the Ocean and Bay Coastlines on the San Francisco Peninsula"
short: "Peninsula coastline complexity"
order: 3
when: "March 2026"
course: "ES_APPM 395, Northwestern University"
type: "Computational geometry"
summary: "Uses box-counting to compare the geometric complexity of Pacific, Bay, and developed estuary shorelines on the San Francisco Peninsula."
tags:
  - Fractal geometry
  - Coastlines
zoomable: true
previews:
  - src: "/assets/images/work/esam395-coastline-map.png"
    label: "Bay and Ocean coastlines"
    alt: "Map comparing the Bay and Pacific Ocean coastlines along the San Francisco Peninsula."
  - src: "/assets/images/work/esam395-coastline-fractals.webp"
    label: "Coastline fractal dimensions"
    alt: "Box-counting fits and local fractal-dimension plots for Ocean, Bay, and Foster City, Redwood Shores, and Bair Island coastlines."
---

## Overview

This project compares the geometric complexity of the Pacific-facing and Bay-facing shorelines of the San Francisco Peninsula. It also examines a developed Bay subregion comprising Foster City, Redwood Shores, and Bair Island (FRB).

## Method

Official shoreline data were analyzed with a box-counting method: the coastline was overlaid with grids of different cell sizes, and the number of cells intersecting the shoreline was counted. Fractal dimensions were estimated from the scaling relationship over ranges where the local slope was stable.

## Findings

The estimated dimensions are 1.059 ± 0.003 for the Ocean, 1.316 ± 0.005 for the Bay, and 1.408 ± 0.008 for FRB. The Bay shoreline is more intricate than the ocean coastline, while the developed FRB region has the highest measured complexity. This pattern is consistent with the Bay's estuarine geography and the many channels, lagoons, levees, and engineered shorelines in the FRB area.

## Limitations

Fractal-dimension estimates depend on the scale range used for fitting, and local slopes vary most at the largest scales. Testing alternative ranges changed the estimates slightly but did not change the ordering of the three coastlines.
