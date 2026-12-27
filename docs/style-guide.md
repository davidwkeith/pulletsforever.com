# Style Guide

How Pullets Forever posts sound, drawn from the 2025–2026 posts. For frontmatter, images and publishing mechanics see [content-guide.md](content-guide.md).

## Pick the subject

Write about something you did yourself, with a thing that people look up by name. Before you draft, complete this sentence: "I did X with Y, and I found Z."

> I asked three LLMs to write an art brief for a pelican riding a bicycle, then rendered all three briefs through the same image model. Only one of them had taste.

## Voice

First person, plainspoken, a little wry. Write like an engineer explaining something over dinner, not like a press release. Lots of dry humor, much of it at my own expense:

> It has been well over a decade since I first started playing around with emoji domains and in that time I have learned nothing.

> I've been teaching this curriculum for years, and I'm nowhere near that accurate. Just ask my students.

Earn authority with lived experience, not titles: Apple campus in 2007, product launches at Nest, years of teaching CS through TEALS, dysgraphia. Mention it when it bears on the argument, and only then.

## Openings

Open on a scene, a confession, or a blunt hook. Never on background.

- Scene: "Standing in the dairy aisle, staring at fourteen brands of sour cream…"
- Confession: "I'm fine at editing an image prompt and bad at writing one."
- Hook: "Claude really didn't want to write an application in Brainfuck."

Follow up with a short reframe, often two clipped sentences: "The problem isn't knowledge. The problem is math."

Then name the thing and the test before the first heading: "The brief is the only variable."

## Argument

Opinion posts make one claim, and say it outright, often bolded on its own line:

> **Typing, not handwriting, is the foundational literacy of the future — and it is also the more universal and more humane of the two.**

Then steelman the other side ("I'll grant all of it."), and only then rebut. Back claims with concrete numbers ("5 errors in 3,617 messages", "ten hours. On one assignment."). Say plainly where the tool or argument falls short. Every how-to post has a "what you still own" or "is it better? Sometimes." beat.

## Evidence and pictures

Show the result, not only the claim. Give each main result its own picture, and give the measurement you took:

> I currently have a stock pot on a back burner at 20% power, and the stock is a perfect 92 degrees C (198 degrees F).

If the reader can use your prompt, spec or code, put all of it in the post.

## Structure

- **Titles:** Title Case, in one of three forms. Name the product or the task in each one.
  - One plain claim: "Claude Writes Better Image Prompts Than I Do"
  - Two short sentences in tension: "20 Years of Banning Phones. We Don't Have That Long for AI."
  - A review: the product, then the word "review" and the angle: "Copper Charlie Review: Day One with a Battery Induction Range"
- **Description:** one or two sentences that state the test and the result, not the topic. Use 100 to 160 characters.
- **Headings:** short, sentence case, and named for the thing in the section ("The cooktop", "ChatGPT", "The verdict"). A conversational heading is good when it still says what is there ("Ask a novelist"). No "Introduction" or "Conclusion".
- **Paragraphs:** short. One idea each. A one-line paragraph is fine for emphasis.
- **Bold run-in leads** for a sequence of parallel items (layers, lessons, rules), each a full paragraph: "**1. Pedagogical identity.** The Gem's system prompt…"
- **Bullet lists** only for genuinely list-shaped things: takeaways, recommendations, citations. Not for argument.
- **Length:** as long as the test needs. Stop when the result is clear.

## Links

Link generously. Every product, person, study, spec and quote gets a link to the primary source. Every link gets a title attribute in the form `"Page Title — Publisher"`:

```markdown
[Super Bot Fight Mode](https://developers.cloudflare.com/bots/get-started/super-bot-fight-mode/ "Super Bot Fight Mode — Cloudflare Docs")
```

- Books go to Bookshop.org. Concepts go to Wikipedia. Docs go to the vendor's docs, not a blog about them.
- Check every URL before publishing. A 404 means the homework wasn't done.
- Link to your own earlier post on the same subject, and add a link back from that post.

## Footnotes

Use footnotes for asides that are fun but off the main line, and for citation piles. They're often where the best jokes go:

> [^1]: When AIs start volunteering, we are in trouble.

## Endings

End on a short line that calls back to the opening or flips the thesis into a punchline. No summary paragraph.

- "The best feedback is the feedback that actually gets written."
- "No guestbook, but PRs welcome."
- "I'd never heard of Charley Harper, and now I have a new ornament for my Saturnalia tree."

When you want replies, ask one question that a reader can answer, and say where to answer it. Every post needs an ending, reviews too.

## Mechanics

- Em dashes with spaces around them ( — ). Older posts use `--`; don't copy that.
- Numerals for measurements and counts ("17 Workers", "37 seconds"); words for small casual counts ("three agents").
- Code, commands, file names, flags and values in backticks.
- Name AI models when the model matters to the story (e.g., comparing them); otherwise say "Claude" or "the agent".
- Tags are lowercase and few (`ai`, `education`, `cloudflare`, `projects`…).
- Hero image with a descriptive, literal `imageAlt`.

## Before and after you publish

- Check the year in `publishDate`.
- Remove empty headings and leftover lines.
- If a post promises more, write the follow-up or remove the promise.
- Add each share link to the `syndication` field.

## Don't

- Don't open with context, definitions, or "In this post I will…".
- Don't hedge a claim into mush; concede specific points instead.
- Don't use marketing voice ("leverage", "seamless", "game-changer").
- Don't stack bullets where a paragraph would argue better.
- Don't summarize the post at the end.
