# New Year's Game: Kaun Banega Unicorn

A live quiz for a New Year's Eve house party. The questions and a clock show on the TV, guests vote from their phones, and the TV shows who got it right and the ranking.

43 questions in 11 rounds, plus a final bet: Bollywood films pitched as startups, songs written as code, films in emojis, finish-the-meme, AI explained through Bollywood, real Shark Tank US pitches, and questions about the guests themselves.

The guest list and the questions about guests are placeholders (Host, Guest A to Guest G). Put your own guests in `source/questions.js` and rewrite the personal rounds before you play.

## What is in here

| Folder | What it is |
|---|---|
| `game/` | The finished game: `tv.html` for the TV, `index.html` for phones |
| `source/` | The code. Questions and the guest list are in `questions.js` |
| `HISTORY.md` | How it was made, step by step |

## Run it

1. Put the two files in `game/` on any web host, for example by dragging the folder into cloudflare.com/drop.
2. Open your link with `/tv` or `/tv.html` at the end on a laptop, and cast that tab to the TV.
3. Guests scan the code and type their first name. The host, set in `questions.js`, answers only the questions about them.
4. Press **Start the show**.

Laptop keys: space pauses, right arrow skips ahead, M mutes, F is full screen. **New game** clears the scores and makes a new code.

## Change the questions

Edit `source/questions.js`, then run `python3 build.py` inside `source/`. The first option of each question is the right one; the game shuffles them. In hot seat questions the guest's own answer is the right one.

## Good to know

- Phones and TV talk through two free public message relays, EMQX and HiveMQ. Names and answers pass through them, so do not use it for anything secret.
- Fonts are Rozha One and Mukta (Open Font License). The scan code uses qrcode-generator (MIT).
