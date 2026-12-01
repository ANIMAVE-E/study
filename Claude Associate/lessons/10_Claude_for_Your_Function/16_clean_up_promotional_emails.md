# Clean up promotional emails

Source: https://academy.claude.com/use-cases/clean-up-promotional-emails

![Clean up promotional emails result](assets/clean-up-promotional-emails-cmtrslyu.png)εüº

## 1. Describe the task[εéÖ](https://academy.claude.com/use-cases/clean-up-promotional-emails#1-describe-the-task)

Promotional emails accumulate faster than you can unsubscribe. Claude in Chrome can scan through your inbox, identify marketing emails, newsletters, and automated notifications, then present them as a list for you to review before deleting in bulk.

Tell Claude what to look for and what to leave alone. It flags candidates for deletion and waits for your approval before deleting them.

Find emails I likely don't need so I can review and bulk delete.

**Flag these:**

- Promotional emails from retailers/brands
- Newsletters I haven't opened in 3+ months
- Automated notifications (delivered shipping updates, expired calendar reminders)
- Marketing emails from SaaS products

**Don't flag:**

- Emails from actual people (not automated)
- Anything with attachments
- Anything from [my company domain]

**Output:** Show me the list organized by sender so I can review before deleting.

εüûCopy prompt

## 2. Give Claude context[εéÖ](https://academy.claude.com/use-cases/clean-up-promotional-emails#2-give-claude-context)

Claude works within your Gmail session. It can read email content, see sender information, and check whether you've opened messages. It deletes emails only with your permission.

### Required context[εéÖ](https://academy.claude.com/use-cases/clean-up-promotional-emails#required-context)

Before starting your Claude in Chrome session, make sure you're logged into your Gmail account.

## 3. What Claude creates[εéÖ](https://academy.claude.com/use-cases/clean-up-promotional-emails#3-what-claude-creates)

Claude uses your session to scan and sort through your inbox. Claude presents what it found, organized for your review.

I've scanned your inbox and found 847 emails that match your criteria. Here's the breakdown by sender:

**Retailers and brands (312 emails)**

- Amazon promotional: 89 emails
- Target Circle: 45 emails
- Nordstrom: 38 emails
- Best Buy deals: 31 emails
- Various other retailers: 109 emails

**Unopened newsletters (203 emails)**

- Morning Brew: 67 emails (last opened 4 months ago)
- The Hustle: 52 emails (never opened)
- Various Substack newsletters: 84 emails

**Automated notifications (198 emails)**

- Amazon shipping updates: 76 emails (all delivered)
- Google Calendar reminders: 44 emails (past events)
- LinkedIn notifications: 78 emails

**SaaS marketing (134 emails)**

- Notion tips: 23 emails
- Figma updates: 19 emails
- Various trial follow-ups: 92 emails

I left alone:

- All emails from people (not automated senders)
- 34 emails with attachments
- Everything from your company domain

Ready to delete all 847, or would you like to keep any of these senders?

## 4. Follow up prompts[εéÖ](https://academy.claude.com/use-cases/clean-up-promotional-emails#4-follow-up-prompts)

Continue the conversation with Claude to refine, expand, or explore further.

### Adjust and proceed[εéÖ](https://academy.claude.com/use-cases/clean-up-promotional-emails#adjust-and-proceed)

Keep certain senders or categories, then confirm the deletion.

Keep Morning Brew and the Figma updates. Delete everything else.

εüûCopy prompt

### Unsubscribe from unwanted messages[εéÖ](https://academy.claude.com/use-cases/clean-up-promotional-emails#unsubscribe-from-unwanted-messages)

For senders that keep filling your inbox, have Claude unsubscribe instead of just deleting.

For the retailers with more than 15 emails, go through and unsubscribe me instead of just deleting. I don't want to continue receiving these messages.

εüûCopy prompt

### Flag subscription emails you may have missed[εéÖ](https://academy.claude.com/use-cases/clean-up-promotional-emails#flag-subscription-emails-you-may-have-missed)

While scanning emails, Claude can spot receipts and payment confirmations from services you might have forgotten about.

While you're in there, can you find any recurring payment emails? I want to see which subscriptions I'm paying for and see if there are some I forgot to cancel.

εüûCopy prompt

## 5. Tricks, tips, and troubleshooting[εéÖ](https://academy.claude.com/use-cases/clean-up-promotional-emails#5-tricks-tips-and-troubleshooting)

### Permissions before taking actions[εéÖ](https://academy.claude.com/use-cases/clean-up-promotional-emails#permissions-before-taking-actions)

Whether Claude asks for approval before clicking "send," "publish," "post," "submit," or similar action buttons depends on your request and your [permission mode(opens in new tab)](https://support.claude.com/en/articles/12902446-claude-in-chrome-permissions-guide). These actions include sending emails, posting to social media, submitting forms, or messaging others on your behalf. To review them first, say so in your prompt and consider switching to **Manually approve** (**Ask before acting** in the classic side panel).

### Save and schedule your cleanup[εéÖ](https://academy.claude.com/use-cases/clean-up-promotional-emails#save-and-schedule-your-cleanup)

Once your cleanup prompt works well, ask Claude to save it as a [skill(opens in new tab)](https://support.claude.com/en/articles/12512180-use-skills-in-claude). Next time, just type "/" to select it instead of rewriting the whole prompt.

To run it on a schedule, open Claude Desktop and set up a [scheduled task(opens in new tab)](https://support.claude.com/en/articles/13854387-schedule-recurring-tasks-in-claude-cowork) with the same prompt, plus a line asking Claude to use Claude in Chrome. Set the task to require your computer. It works only while your computer is awake, with Claude Desktop and Chrome open.

If you still have the classic side panel, click the shortcut icon below the prompt to save it as a shortcut instead, which you can also schedule.

### Claude keeps working in the background[εéÖ](https://academy.claude.com/use-cases/clean-up-promotional-emails#claude-keeps-working-in-the-background)

Claude keeps scanning even when you switch to other tabsΓÇöas long as Chrome is open. Turn on notifications in extension settings to get alerted when Claude finishes or needs your approval. You'll see a desktop notification when the cleanup list is ready.

## 6. Ready to try for yourself?[εéÖ](https://academy.claude.com/use-cases/clean-up-promotional-emails#6-ready-to-try-for-yourself)

[Claude in Chrome(opens in new tab)](https://claude.com/chrome) is available to all paid plan users. [Install the extension(opens in new tab)](https://claude.com/download), sign in with your Claude account, and try this workflow on your inbox today. Pin the extension to your toolbar for quick access.

Find emails I likely don't need so I can review and bulk delete.

Get Claude in ChromeεÇò
