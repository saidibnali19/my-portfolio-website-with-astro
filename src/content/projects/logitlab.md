---
title: LogitLab
slug: logitlab
summary: "LogitLab runs a binary logistic regression from start to finish: it cleans the data, tests the assumptions, fits the model and explains every automatic choice in plain English."
description: "LogitLab runs a binary logistic regression from start to finish: it cleans the data, tests the assumptions, fits the model and explains every automatic choice in plain English. It refuses analyses that would mislead, such as too few events per model term. Version 1 runs the full Framingham Heart Study example (4,240 rows) across eight report sections, with a what-if risk explorer and a PDF, CSV and Python-script export."
role: Sole designer and developer
stack:
  - Next.js 16
  - React 19
  - TypeScript
  - Tailwind 4
  - Hand-drawn SVG charts
  - Python
  - pandas
  - statsmodels
  - scikit-learn
  - SciPy
  - FastAPI
  - Turborepo
liveUrl: https://logitlab.vercel.app
codeUrl: https://github.com/saidibnali19/logitlab
image: ../../assets/projects/logitlab.webp
imageAlt: "Screenshot of the LogitLab home page: the headline \"A statistician's analysis, with every choice explained\", a green Try with Framingham data button, and previews of an odds-ratio chart, an ROC curve and assumption-check verdicts"
featured: true
order: 1
status: live
kind: data
---

## The problem

The Framingham analysis was run by hand, one notebook step at a time. LogitLab began as a way to turn that same workflow into software meant to work for any binary outcome: clean the data, test the assumptions, fit the model, say how far to trust it, and show the reasoning behind every automatic choice.

The source was a final-year statistics project, a logistic regression study of 10-year coronary heart disease risk in Framingham participants, completed by Group 3, a team of five.

## The approach

LogitLab is an opinionated statistician in a box, not a menu of every test. A visitor opens the Framingham example in one click and reads a report in eight sections:

- Your data at a glance: detected column roles, a suggested target, and flags for ID, constant and leaky columns.
- Data hygiene: missing values, how each gap was filled, and a decision log of every automatic choice.
- Know your data: summary tables, distributions by outcome and a correlation heatmap.
- Assumption checks: traffic-light verdicts on sample size, multicollinearity, linearity and influential points, plus checks that the results do not depend on them.
- The model: odds ratios with 95% confidence intervals, per unit or per standard deviation, with a plain-English reading of each.
- How well does it work: ROC, precision-recall and calibration, with a live threshold slider.
- What-if explorer: move the sliders and watch the predicted risk change instantly.
- Takeaways and export: a plain-English summary, a PDF report, a coefficients CSV and a reproducible Python script.

Behind the report, a Python engine (pandas, statsmodels, scikit-learn, SciPy) turns a CSV into a single JSON result, and the Next.js app only displays it. The engine decides and the interface displays: a verdict is data, and the page styles it without deciding pass or fail. The charts are hand-written SVG with d3-scale. The repository is a Turborepo with the web app, a small FastAPI service and the engine.

In version 1 nothing runs Python while a visitor browses. The example results are generated ahead of time by the engine, validated against a shared contract, and shown by the web app.

## Key decisions

- **Refuse analyses that would mislead.** LogitLab stops when there are fewer than 5 events per model term, when predictors are perfectly collinear, or when the predictors separate the outcome perfectly. The message explains why.
- **Decide, then explain.** Every automatic choice goes in the decision log with its reason and, where one exists, the alternative that was considered. The Framingham example logs 13 choices, all automatic.
- **Never drop a predictor silently.** A failed assumption leads to a warning and a sensitivity check. The example's verdict reads "No predictor was removed."
- **Give honest verdicts.** An AUC of 0.70 is called "modest", not "acceptable". The takeaways say what the numbers do not show, and that these are associations, not causes.
- **Keep the test rows honest.** Evaluation uses an 80/20 stratified hold-out, and the test rows are used once. Imputation for the evaluation is learned from the training rows only, and the cut-off is tuned on cross-validation predictions from the training rows.
- **Check the results do not depend on the choices.** The model is refitted on complete rows only, and again without the 1% most influential rows.
- **Treat a failed linearity check as a prompt to look, not a reason to remove.** For diastolic blood pressure the Box-Tidwell p is 0.022. Allowing a curve improves the fit by 3.2 AIC points (likelihood-ratio p = 0.028) and no other odds ratio moves by more than 2.9%, so the report calls the straight-line version reasonable.
- **Generate, don't hand-edit.** A generator script writes the results, validates them against the contract, and runs the exported Python script on the CSV. It fails if the script's coefficients differ from the report's. The script reproduces all 18 coefficients exactly.
- **Collect nothing.** Version 1 reads no files and sends nothing anywhere. There are no accounts, no database, no analytics and no tracking cookies. The one thing the site remembers is the light or dark theme choice, kept in the browser.

## Results

For the Framingham Heart Study example:

- **Data:** 4,240 rows, 16 columns and 644 events (15.2%). 582 rows (13.7%) had at least one gap, across 7 columns.
- **Model:** 15 predictors and 17 model terms, 37.9 events per term (10 is the usual guideline). Six terms show clear evidence of an association.
- **Discrimination:** AUC 0.70 on 848 unseen rows (129 events), called "modest". The 5-fold cross-validation AUC is 0.73 (95% CI 0.69 to 0.78).
- **At a cut-off of 0.15:** it catches 60% of cases (78 of 129) and clears 68% of non-cases (490 of 719). About 1 in 4 people flagged is a case (precision 25%).
- **Calibration:** slope 0.74, so predicted risks are too spread out. The Hosmer-Lemeshow test finds no clear misfit (p = 0.237).
- **Leading findings:** prior stroke 2.64 (95% CI 1.11 to 6.30), age 1.68 per standard deviation (1.51 to 1.87), and male versus female 1.63 (1.34 to 1.99).
- **Sensitivity:** 2 of 4 checks changed something: complete rows only, and a refit without the 42 most influential rows.

LogitLab is live on Vercel. It is a learning and portfolio project, not a clinical tool, and its output should not inform medical decisions.

## Next steps

- **Analyse your own CSV.** This is built: the engine already sits behind a FastAPI service that analyses an uploaded file in memory and never stores it. The live site stays at version 1 until the service is deployed and the web app is given its address, so it never offers an upload that cannot work. Deploying the service is the remaining step (the repository includes a Render setup), and peak memory still needs measuring on the real host.
- **Let the user change any choice LogitLab made.** Planned for a later version.
- **Known limits.** Binary outcomes only, and rows are assumed independent, not tested. Version 1 analyses the prepared example only.

## Data and credit

The example data is the Framingham Heart Study dataset as shared on Kaggle, a publicly available, de-identified dataset used here for academic research. Credit for the study goes to the Framingham Heart Study and its participants.

The Framingham analysis and its findings are the shared work of Group 3, the five-person final-year statistics team. LogitLab's design and code are my own work.
