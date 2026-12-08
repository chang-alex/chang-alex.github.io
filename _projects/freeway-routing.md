---
layout: project
title: "Freeway Routing: Comparing Relative Travel Times Using Network Analysis"
short: "Freeway access in San Carlos"
order: 5
when: "January 2026"
course: "ES_APPM 395, Northwestern University"
type: "Network analysis"
summary: "Uses street-network routing and modeled intersection delays to compare local access to U.S. 101 and I-280 in San Carlos."
tags:
  - Network analysis
  - Transportation
zoomable: true
previews:
  - src: "/assets/images/work/esam395-freeway-routing.webp"
    label: "Travel-time differences"
    alt: "Map of modeled San Carlos street-network nodes, colored by whether they are closer to U.S. 101 or I-280."
---

## Overview

This project asks whether neighborhoods in San Carlos have faster modeled access to U.S. 101 or I-280, two north–south routes along the Peninsula. It compares travel times from local street intersections to the nearest northbound freeway entrances.

## Method

The street network was built from OpenStreetMap data as a directed graph, with intersections as nodes and road segments as edges. Dijkstra's algorithm found the fastest route from each of 784 analyzed nodes to each freeway. Edge times used assumed speeds by road type and added delays for stop-controlled and signalized intersections.

## Findings

With stoplight delays included, about 46% of analyzed nodes were closer to I-280. Removing signal delays lowered that share to 26%, indicating that intersection delay—not just distance—can change which freeway is faster to reach. For most nodes, the modeled travel times differed by less than five minutes; the largest difference was 14.5 minutes.

## Limitations

The map represents estimated rather than observed travel times. Road speeds and intersection delays are assumptions, and the model does not account for live traffic or changing signal timing. Varying the assumed speeds and smaller intersection delays had little effect, but signal delays were influential.
