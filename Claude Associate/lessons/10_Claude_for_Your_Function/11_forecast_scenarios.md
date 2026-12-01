# Forecast & scenario modeling

Source: https://academy.claude.com/use-cases/forecast-scenarios

Film: a self-playing walkthrough of asking Claude to build base, upside, and downside forecast scenarios, pausing to confirm which assumptions should differ before returning an updated workbook and explanatory memo.

Build forecast scenarios

Leadership asks for three forecast cases and the reasons behind each one.

Planning / FY-forecast

4 files

Folder

driver-model-FY27.xlsx

Driver model

XLSX

assumptions-Q1.docx

Last quarterΓÇÖs memo

DOCX

How can I help you today?

Pull the latest actuals into the driver model, extend it four quarters, and run base, upside, and downside scenarios. For each, list which assumptions changed and by how much, then write a one-page memo explaining what drives the difference.

Reading the Q2 close export0s

Read4 sources

Readnetsuite-actuals-Q2-FY27.csv

Readdriver-model-FY27.xlsx

Readheadcount-plan.xlsx

Readassumptions-Q1.docx

Which assumptions should change between the three cases?

Win rate, churn and hiring pace

All six, including pricing and expansion

Win rate, churn and hiring pace

Win rate, churn and hiring pace only.

Used 4 sources42s

I rebased the model on the Q2 close ($40.0M opening ARR) and ran base, upside and downside four quarters out: they end $7.0M apart, differing only in win rate, churn and hiring. The memo sizes each changed assumption, in last quarterΓÇÖs format.

driver-model-FY27.xlsx

Spreadsheet

Download

assumptions-memo-Q3-FY27

Document

Download

![](assets/google-sheets-k5mxxqec.svg)driver-model-FY27.xlsx

HomeInsertDrawPage LayoutFormulasDataReviewView

Aptos Narrow

11

General

C14

fx

=C10+C11+C12+C13

|  | A | B | C | D | E | F |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | FY27 re-forecast ΓÇö Q3 FY27 to Q2 FY28, three cases ($K)Opening ARR = Q2 FY27 close, ledger export of 28 Aug 2026 | | | | | |
| 2 | Driver / lineΓû╛ | Q2 FY27 actualΓû╛ | BaseΓû╛ | UpsideΓû╛ | DownsideΓû╛ | NoteΓû╛ |
| 3 | Assumptions, next four quarters |  |  |  |  |  |
| 4 | Pipeline per ramped AE, per quarter | 400 | 400 | 400 | 400 | held |
| 5 | Win rate | 25% | 25% | 28% | 20% | flexed ΓÇö new packaging from Q4 / longer enterprise cycles |
| 6 | AE hires (headcount plan: 6 in Q3) | ΓÇö | 6 | 6 | 0 | flexed ΓÇö downside = hiring freeze |
| 7 | Gross churn, % of opening ARR | 8.0% | 8.0% | 6.0% | 13.0% | flexed ΓÇö downside loses two at-risk renewals (2,000) |
| 8 | Gross expansion, % of opening ARR | 12.0% | 12.0% | 12.0% | 12.0% | held |
| 9 | List price change | 0% | 0% | 0% | 0% | held |
| 10 | Opening ARR (Q2 FY27 close) | 40,000 | 40,000 | 40,000 | 40,000 | netsuite-actuals-Q2-FY27.csv |
| 11 | New ARR | 2,200 | 10,000 | 11,200 | 7,040 | = AE-quarters ├ù row 4 ├ù row 5 |
| 12 | Expansion | 1,150 | 4,800 | 4,800 | 4,800 |  |
| 13 | Churn | (790) | (3,200) | (2,400) | (5,200) |  |
| 14 | Ending ARR (Q2 FY28) | 40,000 | 51,600 | 53,600 | 46,640 |  |
| 15 | Growth vs opening | ΓÇö | 29.0% | 34.0% | 16.6% |  |
| 16 | vs Base | ΓÇö | ΓÇö | +2,000 | (4,960) |  |
| 17 | Ramped AE-quarters in window | ΓÇö | 100 | 100 | 88 | 22 ramped today; Q3 hires ramp two quarters |
| 18 | Implied net retention | 104% | 104% | 106% | 99% | = 1 + row 8 ΓêÆ row 7 |
| 19 |  |  |  |  |  |  |
| 20 |  |  |  |  |  |  |
| 21 |  |  |  |  |  |  |
| 22 |  |  |  |  |  |  |
| 23 |  |  |  |  |  |  |
| 24 |  |  |  |  |  |  |

DriversActualsForecastScenariosLog+Ready  ┬╖

The cases differ only in the assumptions you named.

**assumptions-memo-Q3-FY27**

FileEditViewInsertFormatToolsExtensionsHelp

Share*Γû╛*EB

Assumptions memo

# FY27 re-forecast: three cases for Q3 FY27 ΓÇô Q2 FY28

|  |  |  |  |
| --- | --- | --- | --- |
| To | Leadership team | Date | 28 August 2026 |
| From | FP&A | Model | driver-model-FY27.xlsx, Scenarios tab |
| Re | Base, upside and downside on the Q2 FY27 close | Format | Follows assumptions-Q1.docx |

## Summary

Opening ARR is $40.0M at the Q2 close. Base ends Q2 FY28 at $51.6M (+29%), upside at $53.6M (+34%), downside at $46.6M (+17%). All three run on the same driver model; they differ only in win rate, churn and hiring pace, as agreed.

|  |  |  |
| --- | --- | --- |
| Base**$51.6M***ending ARR Q2 FY28 ┬╖ +29% on $40.0M* | Upside**$53.6M***ending ARR Q2 FY28 ┬╖ +34% on $40.0M* | Downside**$46.6M***ending ARR Q2 FY28 ┬╖ +17% on $40.0M* |

## What we held at plan

Pipeline per ramped AE at $400K a quarter, gross expansion at 12% of opening ARR, list price unchanged. These are identical in every case.

## What differs between the cases

| Assumption | Base | Upside | Downside | Why |
| --- | --- | --- | --- | --- |
| Win rate | 25% | 28% | 20% | Upside assumes the Q4 packaging change lifts conversion three points; downside assumes enterprise cycles lengthen. |
| AE hires in Q3 | 6 | 6 | 0 | Downside is a hiring freeze; upside does not assume extra capacity. |
| Gross churn, % of opening ARR | 8% | 6% | 13% | Downside loses both at-risk enterprise renewals ($2.0M). |
| Ending ARR vs Base ($K) | ΓÇö | +2,000 | (4,960) | Spread between upside and downside: $7.0M. |

## What drives the difference

The $7.0M spread between upside and downside is mostly two things. Retention is $2.8M of it: the downside case loses the two enterprise renewals flagged at risk in July ($2.0M), and the upside case assumes churn two points better than plan ($0.8M). Win rate is $3.2M: every point of win rate on a $40M pipeline is worth $0.4M of new ARR, and the cases sit eight points apart. The hiring freeze accounts for the remaining $1.0M, and only because the six Q3 hires would have been ramped for the last two quarters of the window; a freeze that starts later than October costs almost nothing inside this forecast.

|  |  |  |  |
| --- | --- | --- | --- |
| Retention**$2.8M** | Win rate**$3.2M** | Hiring pace**$1.0M** | Upside ΓêÆ downside**$7.0M** |

## What would change our view

- Q3 win rate below 23% two months in: move to the downside hiring plan.
- Either at-risk renewal signs: downside churn drops to 10.5%.

## Actuals rebased

Q2 FY27 closed at $40.0M ending ARR: 22 ramped AEs, win rate 25%, quarterly churn 2.0%. The Forecast tab now starts from these figures.

The memo says which assumption drives each gap.

Run this every Monday: if new actuals have closed, roll the model forward, rerun the three cases on the drivers we chose and save the memo beside it.

**Monthly re-forecast**Mondays at 9:00 AM

Each run

Rolls the driver model forward on the new close

Reruns base, upside and downside on your chosen drivers

Saves the memo beside the model*for you to review*

Claude Academy

εâü

εâü0:03 / 0:561├ù

Illustration. Product screens are simplified.

Build forecast scenarios

Leadership asks for three forecast cases and the reasons behind each one.

Name your three cases and ask Claude to list the assumptions it changes.

Claude reads the closed actuals first, then your model, hiring plan and last memo.

When something is yours to decide, Claude stops and asks.

You get the workbook and a memo, with what Claude changed at the top.

The cases differ only in the assumptions you named.

The memo says which assumption drives each gap.

You can put it on a schedule, and Claude runs the cases again whenever new actuals close.

Leadership sees three cases on one model, with your reasons attached.

Pull the latest actuals into the driver model, extend it four quarters, and run base, upside, and downside scenarios. For each, list which assumptions changed and by how much, then write a one-page memo explaining what drives the difference.

Which assumptions should change between the three cases? Win rate, churn and hiring pace / All six, including pricing and expansion

I rebased the model on the Q2 close ($40.0M opening ARR) and ran base, upside and downside four quarters out: they end $7.0M apart, differing only in win rate, churn and hiring. The memo sizes each changed assumption, in last quarterΓÇÖs format.

driver-model-FY27.xlsx, assumptions-memo-Q3-FY27

## Set up[εéÖ](https://academy.claude.com/use-cases/forecast-scenarios#set-up)

### Connect your tools[εéÖ](https://academy.claude.com/use-cases/forecast-scenarios#connect-your-tools)

Claude is more powerful when it works directly with your systems. You control permissions and access. [Learn about tool access(opens in new tab)](https://support.claude.com/en/articles/13730515-manage-claude-s-tool-access).

[Add a connector(opens in new tab)](https://claude.ai/desktop/customize/connectors) for each tool you want Claude to use.

εüò

NetSuite

[εÇüConnect](https://claude.ai/desktop/directory/netsuite)

![](data:image/svg+xml,%3csvg%20viewBox='0%200%2016%2016'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='m1.846%2012.624.64%201.104c.133.233.324.415.548.548l2.284-3.953H.75c0%20.258.066.515.199.748l.897%201.553Z'%20fill='%230066DA'/%3e%3cpath%20d='M8%205.672%205.716%201.72a1.54%201.54%200%200%200-.548.548L.949%209.576a1.53%201.53%200%200%200-.199.747h4.568L8%205.672Z'%20fill='%2300AC47'/%3e%3cpath%20d='M12.966%2014.276c.225-.133.415-.315.548-.548l.266-.457%201.27-2.2a1.5%201.5%200%200%200%20.2-.748h-4.568l.972%201.91%201.312%202.043Z'%20fill='%23EA4335'/%3e%3cpath%20d='M8%205.672%2010.284%201.72a1.5%201.5%200%200%200-.748-.2H6.464a1.5%201.5%200%200%200-.748.2L8%205.672Z'%20fill='%2300832D'/%3e%3cpath%20d='M10.682%2010.323H5.318l-2.284%203.953c.224.133.482.2.747.2h8.438c.265%200%20.523-.075.747-.2l-2.284-3.953Z'%20fill='%232684FC'/%3e%3cpath%20d='m12.941%205.922-2.11-3.655a1.54%201.54%200%200%200-.547-.548L8%205.672l2.682%204.651h4.56a1.5%201.5%200%200%200-.2-.747L12.94%205.922Z'%20fill='%23FFBA00'/%3e%3c/svg%3e)

Google Drive

[εÇüConnect](https://claude.ai/desktop/directory/google-drive-drivemcp)

![](data:image/svg+xml,%3csvg%20viewBox='0%200%2024%2024'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20fill='%23F25022'%20d='M1%201h10.5v10.5H1z'/%3e%3cpath%20fill='%237FBA00'%20d='M12.5%201H23v10.5H12.5z'/%3e%3cpath%20fill='%2300A4EF'%20d='M1%2012.5h10.5V23H1z'/%3e%3cpath%20fill='%23FFB900'%20d='M12.5%2012.5H23V23H12.5z'/%3e%3c/svg%3e)

Microsoft 365

[εÇüConnect](https://claude.ai/desktop/directory/microsoft-365)

[εÇòBrowse connectors in Claude](https://claude.ai/desktop/customize/connectors)

εéù

**Want to try this task before setting anything up?** Drag in your files, or give Claude access to a folder in the Claude desktop app. Then start with the prompt.

### Set your working folder[εéÖ](https://academy.claude.com/use-cases/forecast-scenarios#set-your-working-folder)

Drag the files you'll use (the driver model, last quarter's assumptions memo, the headcount plan) into one folder on your machine, then [give Claude access to it(opens in new tab)](https://academy.claude.com/tutorials/navigating-the-claude-desktop-app#folders) in the Claude desktop app. Claude reads from it and writes the extended model, scenario tabs, and memo back to it. If you'll re-forecast every month, [create a project(opens in new tab)](https://support.claude.com/en/articles/14116274-organize-your-tasks-with-projects-in-claude-cowork) from that folder so the model, memory, and scheduled runs stay attached.

Planning / FY-forecast

driver-model-FY27.xlsxApr 3, 2026214 KB

headcount-plan.xlsxMar 28, 202646 KB

assumptions-Q1.docxJan 14, 202628 KB

In CoworkΓÇÖs chat bar:εü▓Planning / FY-forecastεÇº

## The prompt[εéÖ](https://academy.claude.com/use-cases/forecast-scenarios#the-prompt)

### Copy this into Claude[εéÖ](https://academy.claude.com/use-cases/forecast-scenarios#copy-this-into-claude)

Pull the latest actuals into the driver model, extend it through the next four quarters, and run base, upside, and downside scenarios. For each scenario list the assumptions you changed and by how much, then write a one-page memo explaining what drives the difference between them in plain English for the leadership review.

εüû

εü▓Planning / FY-forecastεÇòOpen in Claude

### Why this works[εéÖ](https://academy.claude.com/use-cases/forecast-scenarios#why-this-works)

εÇ▒Prompt

**Start from the source data.** "Pull the latest actuals into the driver model" rebases the forecast on what just closed, so every scenario starts from the same true-up and the planning cycle isn't waiting on a manual roll-forward.

εÇ▒Prompt

**Name the scenarios.** Calling for base, upside, and downside in one run keeps the three cases on the same driver tree, so the only thing that differs is the assumptions you can defend.

εÇ▒Prompt

**Ask it to list its assumptions.** "List the assumptions you changed and by how much" produces the audit trail leadership asks for first; the memo explains the why, the log shows the what.

εüòSource

**Keep source files in the working folder.** The driver model and prior memo sit in the working folder (or a connected spreadsheet), so the new periods and scenario tabs write back as working formulas next to the original.

### Get a better draft[εéÖ](https://academy.claude.com/use-cases/forecast-scenarios#get-a-better-draft)

εÇ┐Practice

**Add an example to match.** Drop an example you like into the folder and Claude matches your structure and voice.

εÇ┐Practice

**Ask it to flag uncertainty.** Add "flag anything you're not confident about" so you know where to look first when you review the draft.

## Make Claude work for you[εéÖ](https://academy.claude.com/use-cases/forecast-scenarios#make-claude-work-for-you)

Tell Claude your own rules for this task, such as your scenario sensitivities and your memo format, then save what you've done as a skill of your own. A few minutes of conversation and it runs with your standards from then on.

Make what we've done in this task so far into a skill called /forecast-scenarios.

εüû

εü▓Planning / FY-forecastεÇòOpen in Claude

Review the skill, and save it if Claude hasn't already.

εéù

**Tip:** tell Claude to edit the skill for you.

## Make it repeatable[εéÖ](https://academy.claude.com/use-cases/forecast-scenarios#make-it-repeatable)

### Run it on a schedule[εéÖ](https://academy.claude.com/use-cases/forecast-scenarios#run-it-on-a-schedule)

The re-forecast is due every month after actuals close, so schedule a weekly check for the new close. Ask Claude to set up a scheduled task, or open **Scheduled** in the sidebar, and `/forecast-scenarios` rebases on the latest actuals and refreshes all three scenarios automatically.

Set up a scheduled task for every Monday at 9am: if new actuals have closed, run /forecast-scenarios against them, write the updated model and scenarios to Planning / FY-forecast, and save the assumptions memo alongside.

εüû

εü▓Planning / FY-forecastεÇòOpen in Claude

εüâScheduled taskActive

Monthly re-forecast

Runs `/forecast-scenarios` when new actuals have closed and writes the refreshed model, three scenarios, and assumptions memo to Planning / FY-forecast.

Every **Monday at 9:00am**[εÇòOpen in Claude](https://claude.ai/desktop/scheduled-task)

To use a folder on your computer during a scheduled task, keep your computer on and awake with the Claude desktop app open so Claude can access it.

## Share with your teammates[εéÖ](https://academy.claude.com/use-cases/forecast-scenarios#share-with-your-teammates)

Your `/forecast-scenarios` skill now carries your driver tree, your scenario sensitivities, and your memo format. Share it so every FP&A partner runs the same model the same way, and leadership sees one consistent set of scenarios no matter who owns the number.

εéÅ

Share the skill

You can share a skill you created. In [your skills(opens in new tab)](https://claude.ai/customize/skills/yours), open the **...** menu next to `/forecast-scenarios`, select **Share**, and pick your teammates. For your whole organization, open the skill and select **Publish to org**, if your admin allows. Your teammates get the skill with your drivers and assumptions baked in, so they don't have to build it again.

## Going forward[εéÖ](https://academy.claude.com/use-cases/forecast-scenarios#going-forward)

### Now set up in Claude

Your tools

εüòNetSuite![](data:image/svg+xml,%3csvg%20viewBox='0%200%2016%2016'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='m1.846%2012.624.64%201.104c.133.233.324.415.548.548l2.284-3.953H.75c0%20.258.066.515.199.748l.897%201.553Z'%20fill='%230066DA'/%3e%3cpath%20d='M8%205.672%205.716%201.72a1.54%201.54%200%200%200-.548.548L.949%209.576a1.53%201.53%200%200%200-.199.747h4.568L8%205.672Z'%20fill='%2300AC47'/%3e%3cpath%20d='M12.966%2014.276c.225-.133.415-.315.548-.548l.266-.457%201.27-2.2a1.5%201.5%200%200%200%20.2-.748h-4.568l.972%201.91%201.312%202.043Z'%20fill='%23EA4335'/%3e%3cpath%20d='M8%205.672%2010.284%201.72a1.5%201.5%200%200%200-.748-.2H6.464a1.5%201.5%200%200%200-.748.2L8%205.672Z'%20fill='%2300832D'/%3e%3cpath%20d='M10.682%2010.323H5.318l-2.284%203.953c.224.133.482.2.747.2h8.438c.265%200%20.523-.075.747-.2l-2.284-3.953Z'%20fill='%232684FC'/%3e%3cpath%20d='m12.941%205.922-2.11-3.655a1.54%201.54%200%200%200-.547-.548L8%205.672l2.682%204.651h4.56a1.5%201.5%200%200%200-.2-.747L12.94%205.922Z'%20fill='%23FFBA00'/%3e%3c/svg%3e)Google Drive![](data:image/svg+xml,%3csvg%20viewBox='0%200%2024%2024'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20fill='%23F25022'%20d='M1%201h10.5v10.5H1z'/%3e%3cpath%20fill='%237FBA00'%20d='M12.5%201H23v10.5H12.5z'/%3e%3cpath%20fill='%2300A4EF'%20d='M1%2012.5h10.5V23H1z'/%3e%3cpath%20fill='%23FFB900'%20d='M12.5%2012.5H23V23H12.5z'/%3e%3c/svg%3e)Microsoft 365

Your folder

εü▓Planning / FY-forecast

Running `/forecast-scenarios` each period gives you a forecast that's current with closed actuals, with scenarios and their assumptions documented together ΓÇö ready to review instead of rebuild.

You did this for one forecast. The same approach covers cash-flow projections, department budgets, and the long-range plan ΓÇö each one becomes a skill your team runs the same way.

[Next: Explain a varianceεÇÉ](https://academy.claude.com/use-cases/explain-a-variance)
