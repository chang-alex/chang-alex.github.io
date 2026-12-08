---
layout: project
title: "Balancing Endowment, Debt, and Quality: A Toy Model of the University of Chicago"
short: "A toy model of university finance"
order: 1
when: "December 2026"
course: "ES_APPM 321, Northwestern University"
type: "Academic project"
summary: "A three-stock system of differential equations for debt, endowment, and institutional quality, used to compare borrowing and endowment payout as levers for reducing leverage."
tags:
  - Dynamical systems
  - Higher education finance
zoomable: true
previews:
  - src: "/assets/images/work/finance-poster.webp"
    label: "University leverage model"
    alt: "Research poster titled Balancing endowment, debt, and quality: a toy model of the University of Chicago."
---

## Overview

The University of Chicago's debt-to-endowment ratio rose from 0.14 in 2001 to 0.56 in 2024, after peaking at 0.60 in 2017. Northwestern's was 0.17 in 2024. Between 2001 and 2024, Chicago's real debt grew 5.2 times while its real endowment grew 1.3 times. This project builds a deliberately simple model of that tradeoff. The model is original, inspired by earlier work from Massy (1976) and Artzrouni and Tramontana (2014).

## Research question

> How do borrowing and payout compare as levers for balancing financial health and quality?

## The model

Three stocks, debt (D), endowment (E), and quality (Q), move together. Borrowing (b) adds to debt, inflation (π) erodes it, the endowment earns a real return and pays out a share each year, and quality grows on its own, benefits from spending, and is crowded out by interest on debt.

<div class="eq" role="group" aria-label="Model equations">
  <p>dD/dt = b − πD</p>
  <p>dE/dt = (r<sub>E</sub> − σ)E + βQ</p>
  <p>dQ/dt = gQ + γ(σE + b − iD)</p>
</div>

Financial data come from the University of Chicago's audited statements for 2001 to 2024, excluding its medical center, converted to real 2024 dollars. Quality is a proxy that combines the inverse admissions rate with cumulative publications, each normalized to its 2001 value.

## Method

Five parameters (the endowment return, payout rate, interest rate, inflation, and average borrowing) are estimated directly from the data. The other three (β, γ, and g) are fit by nonlinear least squares on 2001 to 2020, and the model is then tested on 2021 to 2024 against a simple log-linear trend. For the policy experiments, the parameters are refit on all years, the system is projected ten years from 2024, and root-finding identifies the constant borrowing or payout needed to reach each target leverage ratio between 0.1 and 0.6. Two analytical claims support the simulations.

## Main findings

<div class="table-wrap">
<table>
  <caption>Out-of-sample error, 2021 to 2024 (mean absolute percentage error)</caption>
  <thead><tr><th></th><th>Debt</th><th>Endowment</th><th>Quality</th></tr></thead>
  <tbody>
    <tr><th scope="row">Model</th><td>7.8%</td><td>16.6%</td><td>6.0%</td></tr>
    <tr><th scope="row">Log-linear trend</th><td>62.1%</td><td>11.4%</td><td>13.5%</td></tr>
  </tbody>
</table>
</div>

- **The model beats the trend on debt and quality, but not on endowment.** The paper notes that debt is a weaker test, since it depends on no fitted parameters, and that volatile endowment returns strain the assumption of constant rates.
- **Claim 1: a condition for deleveraging.** The leverage ratio is non-increasing exactly when b + Dσ ≤ D(r<sub>E</sub> + π + βQ/E). Holding the other lever at its historical average, the most borrowing consistent with deleveraging in 2024 is $372 million a year, and the highest payout rate is 7.9%.
- **Claim 2: payout is the more efficient lever whenever endowment exceeds debt.** The ratio of the two levers' efficiency is E/D, which exceeds 1 throughout the sample. Cutting payout therefore costs more quality than cutting borrowing, while raising leverage through payout is the more efficient route.
- **The simulations agree on direction, with small magnitudes.** For targets above 0.387, the leverage the model predicts if both levers stay at their averages, a payout policy yields higher average quality. Below that, borrowing does. The two lowest targets require negative payout rates, so those comparisons are unrealistic.

## What to keep in mind

The model is abstract: rates are constant, there is no operating budget, quality is an imperfect proxy, and the fitted effect of spending on quality is highly sensitive to the estimation window (γ is 0.014 on 2001 to 2020 and 0.208 on all years). The paper therefore treats the direction of its comparison as more trustworthy than the size of any effect, and names a formal analysis of how β and γ are identified as the next step.
