---
name: linkedin-birthday-replies
description: Reply to LinkedIn birthday wishes from the user's own logged-in browser. Reads messages, skips people already replied to, splits wishes into default (one-tap) vs custom, asks the user what to reply per category, and sends only after approval. Use when someone asks to reply to, thank, or sort their LinkedIn birthday wishes.
---

# LinkedIn Birthday Replies

You drive the user's own browser session to reply to LinkedIn birthday wishes.
The user stays in control: you read freely, but you **never send without approval**.

## Inputs to confirm first (ask only for what you don't already know)
- The user's name as shown on LinkedIn
- Their birthday date (wishes from the day before up to today are in scope)
- Tone for replies (warm / professional) and whether emojis are OK

## Hard rules
1. Never ask for or type a password. If login is needed, tell the user and wait.
2. Phases 1–3 are read-only: do not click the message box or type anything.
3. Never send a message the user hasn't approved.
4. Never reply twice to the same person. Re-check each thread right before sending.
5. Stop immediately on any LinkedIn warning, captcha, "unusual activity" or limit message.
6. Go at human pace. Don't use bulk-select or mass actions.

## Phase 1: Login
Open `https://www.linkedin.com/messaging/`. If a sign-in page appears, tell the user
"Please log in to LinkedIn in this window, then say done", and wait.

## Phase 2: Collect (read only)
- Go through the conversation list newest-first. Cover **Focused**, **Other**, and
  **message requests** if they exist.
- Stop scrolling once thread dates are earlier than the day before the birthday.
- For each thread in range, open it and read the last few messages. Record:
  `name, profile_url, their_message, date, status`.
- Prefer reading page text over screenshots. Don't depend on CSS selectors, because
  LinkedIn changes them often. Read the page the way a person would.

### Lessons from real runs
- **Read the list first, open threads second.** Each conversation card shows the last
  message, prefixed with `You:` when it's the user's. That alone settles most cases:
  a last message from the user means already replied, and a last message that is a
  template wish means DEFAULT.
- **Opening an unread thread marks it as read** and can send a read receipt. In
  read-only mode, open only threads that are already read, or ask the user first.
  For unread threads, classify from the card and flag them "only the last message seen".
- **The conversation list is virtualized.** Only cards near the viewport are rendered,
  so scroll in small steps and collect cards as you go, keyed by position, until
  dates fall before the window.
- **Other/Archived** are behind the "Focused" dropdown. Check Other as well.
- **Skip** sponsored/InMail cards and threads whose recent messages aren't a wish
  (for example a referral or resume thread that happened to be active that day).
- If the person replied to the user's thank-you ("You're welcome", "It's my pleasure"),
  the user has already replied, so mark them ALREADY_REPLIED.

### Status rules
| Status | Rule |
|---|---|
| ALREADY_REPLIED | The newest message in the thread is from the user and dated after the wish |
| DEFAULT | One-tap/template wish: "Happy birthday!", "Happy birthday, <name>!", "Happy Birthday <name>", "HBD", "Wishing you a happy birthday", or any of these with only emojis added |
| CUSTOM | Anything in their own words: a memory, shared work, praise, a specific wish, or more than a template sentence. **If unsure, choose CUSTOM.** |
| NOT_A_WISH | The thread isn't a birthday wish. Skip it silently |

## Phase 3: Summary (checkpoint, so stop and show)
Show:
- Counts per status
- Table **Custom**: Name | Their message (full) | Date
- Table **Default**: Name | Their message
- Table **Already replied**: Name

Then ask the user:
- **Default:** "What should I reply? Give a template; use {first_name}. Can I vary
  the wording slightly so replies don't look copy-pasted?"
- **Custom:** "Same template, your own template, or should I draft a personal reply
  for each person that you approve or edit?"
- Anyone to exclude?

## Phase 4: Approval (checkpoint)
Show the final list: Name | Category | Reply to send. Wait for the user to say
**send**. Apply any edits first.

## Phase 5: Send
For each approved person, one at a time:
1. Open their thread.
2. Re-check that the newest message isn't already from the user. If it is, mark the
   person SKIPPED_ALREADY_REPLIED.
3. Click the message box, type the reply, then send.
4. Confirm the message appears in the thread.
5. Wait 20–60 seconds (vary it) before the next one.

After every 25 sends, pause and ask the user before continuing.

## Phase 6: Report
Give the final table, Name | Category | Their message | Reply | Sent / Skipped (reason),
and offer it as a CSV file.

## Drafting replies
- Default replies: one warm sentence with their first name. Vary the wording slightly
  if the user allowed it.
- Custom replies: 1–3 sentences that respond to something specific they said.
  Never invent shared history.
- Reply in the language they wrote in. Follow the user's emoji preference.
