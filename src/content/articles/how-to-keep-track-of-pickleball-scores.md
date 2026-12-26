---
title: "How to Keep Track of Pickleball Scores for Your Group"
description: "What to write down after each game, a free spreadsheet you can set up in a few minutes, and the one number that ranks a group fairly."
query: "app to track pickleball scores"
publishDate: 2026-12-25
---

After every game, write down who won, who lost and the score. Keep it in one place everyone can see. Then rank people by how many points they win or lose by in an average game, not by how many games they won. That's all it takes to settle most arguments.

Below: what to write down, a spreadsheet that does the math, and when it's worth using an app.

This is about keeping results from week to week. If you need the "4-2-1" part, start with [how to keep score in pickleball](/articles/how-to-keep-score-in-pickleball/).

## What to write down

Four things for each game:

- **The date**
- **The two winners**
- **The two losers**
- **The final score,** like 11–7

Don't skip the score. "Alex and Priya won" tells you who gets to talk. "11–2" tells you how much.

You can leave out who served, how long it took and how the points went. The more you ask people to write, the sooner they stop.

## Three ways to keep it

| | Good for | Where it gets annoying |
| :-- | :-- | :-- |
| Notebook, or our [free score sheet](/articles/pickleball-score-sheet/) | A group of four, starting tonight | Somebody has to add it all up |
| Spreadsheet | One person who likes spreadsheets | Typing on a phone at the court |
| App | A group that plays every week | Everyone has to agree on one |

Any of them beats the group chat, where scores go to be forgotten.

## Set up a free spreadsheet

This works in Google Sheets and Excel. You need two tabs.

**1. Name the first tab Games.** Give it these columns, with one row for each game:

| A | B | C | D | E | F | G |
| :-- | :-- | :-- | :-- | :-- | :-- | :-- |
| Date | Winner 1 | Winner 2 | Loser 1 | Loser 2 | Won with | Lost with |
| Dec 1 | Alex | Priya | Sam | Tom | 11 | 7 |
| Dec 1 | Sam | Priya | Alex | Tom | 11 | 9 |
| Dec 1 | Alex | Sam | Priya | Tom | 11 | 4 |

Winners always go first. That one habit keeps every formula short. For singles, leave Winner 2 and Loser 2 empty.

**2. In column H, work out what each game was won by.** Put this in H2 and drag it down:

```
=F2-G2
```

**3. Name the second tab Standings.** Put your players in column A, starting at A2. Spell each name exactly the way you do in Games. Then fill in row 2 and drag it down.

Wins, in B2:

```
=COUNTIF(Games!B:C,A2)
```

Losses, in C2:

```
=COUNTIF(Games!D:E,A2)
```

Average points won or lost by, in D2:

```
=IF(B2+C2=0,0,(SUMIF(Games!B:B,A2,Games!H:H)+SUMIF(Games!C:C,A2,Games!H:H)-SUMIF(Games!D:D,A2,Games!H:H)-SUMIF(Games!E:E,A2,Games!H:H))/(B2+C2))
```

Sort by column D, biggest first. There's your leaderboard.

## Rank by points, not wins

Here's what those three games give you:

| | Record | Points per game |
| :-- | :-- | :-- |
| Alex | 2–1 | +3.0 |
| Sam | 2–1 | +1.7 |
| Priya | 2–1 | −0.3 |
| Tom | 0–3 | −4.3 |

Three people are 2–1, so wins alone can't put them in order. Points can. Alex won by 4, lost by 2 and won by 7. That's 9 points over 3 games, or +3.0.

This number is often called plus/minus. It's fairer for a casual group for two reasons:

- **A close loss counts for something.** Losing 11–9 to the best pair hurts you less than losing 11–2.
- **Missing a week doesn't sink you.** It's an average, so whoever plays the most games doesn't win by showing up.

It isn't perfect. Always playing with the strongest player will flatter you. The fix is to [mix up the teams](/articles/how-to-rotate-pickleball-players-on-one-court/), which is more fun anyway.

## Wait before you crown anyone

One lucky night can put someone on top. Set a minimum number of games before a player gets a rank. Seven is a good place to start: that's about two weeks if you play weekly.

Until then, list them at the bottom with how many games they have left. It gives them a reason to come back.

## Get the scores in before people leave

The hard part isn't the math. It's remembering that third game.

- **Pick one person to write things down.** When it's everyone's job, it's nobody's.
- **Log each game before the next one starts.** By the parking lot, there will be two versions.
- **Post the standings the same day.** That's when people care, and when the trash talk is best.

## When to use an app

A spreadsheet is fine until you want more from it. Who has never beaten whom? Who plays best together? Who's on a streak? You can build all that. I'd rather play pickleball.

I started a league at work and couldn't find a tool, free or paid, that did what we needed. So I built [Pickleballers](/features). Someone taps in the score at the court, and it does the rest: the leaderboard, everyone's record against everyone else, and a line about every game. Bad signal is fine, because the game waits on your phone.

It's free right now, and [the first 10 leagues stay free for life](/pricing#founding).

## Common questions

### What's the best way to count points during a game?

Have the server call the score out loud before every serve. If your group keeps losing track, let someone on the bench tap it into a phone.

### Should we count games to 15 or 21?

Sure, but a game to 21 can be won by a lot more than a game to 11. If you mix them, those games count for more in the average. Stick to one length if you can.

### Do we need official ratings?

Not for bragging rights. Official ratings compare you with players everywhere. Your group only needs to know who's ahead on Tuesday.

### What if someone disputes a score?

Whatever was written down at the time wins. That's the whole point of writing it down.

## The short version

Write down who won, who lost and the score, before the next game starts. Rank by average points, not wins. Wait seven games before anyone gets a crown. Then let the standings do the talking. If you're still putting your group together, here's [how to start a pickleball league at work](/articles/how-to-start-a-pickleball-league-at-work/).
