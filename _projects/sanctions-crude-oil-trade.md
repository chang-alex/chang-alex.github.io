---
layout: project
title: "The Effect of Sanctions on Reported Crude Oil Trade"
short: "Sanctions and crude oil trade"
order: 2
when: "November 2026"
course: "Economics 383, Northwestern University"
type: "Academic project"
summary: "Compares reported crude oil imports from sanctioned exporters with imports from control exporters across four sanction episodes, using monthly UN Comtrade data."
tags:
  - Econometrics
  - International trade
zoomable: true
previews:
  - src: "/assets/images/work/sanctions-method.webp"
    label: "Data and method"
    alt: "Slide describing the data construction, treatment definition, and econometric specification."
  - src: "/assets/images/work/sanctions-results.webp"
    label: "Primary model"
    alt: "Slide showing 21-month price and volume estimates for four sanction episodes, with confidence intervals."
  - src: "/assets/images/work/sanctions-event-study.webp"
    label: "Event study"
    alt: "Slide showing event-study plots of price and volume effects around the start of sanctions."
---

## Overview

Iran, Russia, and Venezuela are among the world's largest net exporters of crude oil and also among the most heavily sanctioned. This paper builds one simple, consistent framework for comparing what sanctions do to reported oil trade, side by side, across four episodes: the January 2012 sanctions on Iran, their May 2018 reimposition, the January 2019 sanctions on Venezuela's state oil company, and the February 2022 sanctions on Russia.

## Research question

> How does the imposition of sanctions affect the reported price and volume of crude oil imported from the sanctioned exporter?

## Data and method

**Data.** Monthly imports of crude petroleum (HS 2709) from UN Comtrade, January 2000 to September 2026. After cleaning, the sample has 569,597 importer, exporter, and month observations from 151 reporting countries and 187 partners. Most of those rows (477,131) are zero-trade rows, filled in for pairs where the importer reported some other flow that month. The paper is explicit that true zeros cannot be told apart from unreported trade.

**Design.** A difference-in-differences model compares the sanctioned exporter with every exporter other than Iran, Venezuela, and Russia. Treatment starts in the first month after the announcement. Importer-exporter pair effects and importer-month effects absorb stable features of each trading relationship and any shock to an importer's demand in a given month.

**Estimation.** Price is the log of unit value (trade value divided by net weight), estimated by OLS. Volume is net weight, estimated by Poisson pseudo-maximum likelihood, which keeps zero-trade flows in the sample. Windows run from 12 to 30 months on each side of the start date, and an event study in three-month bins checks for differences before sanctions begin. Standard errors are clustered by importer-exporter pair.

## Main findings

<div class="table-wrap">
<table>
  <caption>21-month estimates, percent change relative to control exporters</caption>
  <thead><tr><th>Episode</th><th>Volume (PPML)</th><th>Unit value (OLS)</th></tr></thead>
  <tbody>
    <tr><th scope="row">Iran 2012</th><td>−58.4%***</td><td>−0.7%</td></tr>
    <tr><th scope="row">Iran 2018</th><td>−67.0%***</td><td>−3.9%</td></tr>
    <tr><th scope="row">Venezuela 2019</th><td>−64.7%**</td><td>−9.1%**</td></tr>
    <tr><th scope="row">Russia 2022</th><td>−7.0%</td><td>−12.6%***</td></tr>
  </tbody>
  <tfoot><tr><td colspan="3">*, **, and *** mark significance at the 10%, 5%, and 1% levels.</td></tr></tfoot>
</table>
</div>

- **Iran and Venezuela were hit through volume.** Reported import volumes fall sharply, and for Iran the decline grows as the window lengthens.
- **Russia was hit through price.** The main effect is a unit value about 13% lower, with no significant volume effect, which is directionally consistent with existing studies of Russian discounts.
- **The Russian volume result is fragile.** Dropping China and India from the sample gives a 75.7% volume decline at 21 months, significant at the 1% level.
- **The count of buyers falls everywhere.** Importer-months with positive imports from the sanctioned exporter drop by 68.2% (Iran 2012), 57.7% (Iran 2018), 31.8% (Venezuela 2019), and 40.2% (Russia 2022). The paper treats this as descriptive, and as a pointer toward the extensive margin as a future extension.

## What to keep in mind

The event studies show no evidence against parallel trends for price. For volume they do: Iran 2012 and Venezuela 2019 each have a significant pre-sanction bin, so the paper reads those results as a large decline of uncertain exact size. Because each episode has only one treated exporter, conventional clustered standard errors may understate uncertainty. The data also measure reported trade, not every physical movement of oil.
