# Emotion Lab

A story-based study game for PHIL 2100 on two readings: Martha Nussbaum, "Emotions as Judgments of Value and Importance", and Jesse Prinz, "Embodied Emotions" (both in R. C. Solomon, ed., *Thinking about Feeling*, Oxford University Press, 2004).

Play it: https://steffenbuenau.github.io/emotion-lab/

## How it works

There are three missions, one per exam question, each with three short scenes. Students meet the thinkers in the places they belong to, answer their questions, and collect margin notes (page number plus keyword) to copy into their printed texts. Missed questions come back. Each mission ends with decoding the exam question, planning the answer, writing or dictating it with a live coach, and building a question for class. Every scene closes with lab notes on real studies and full citations.

The readings themselves are not included. Characters are illustrations, and their lines paraphrase the readings. Words in quotation marks are quoted with page numbers.

## Two versions

The start page is a walkable 3D game, made for phones first. The earlier drawn version is at https://steffenbuenau.github.io/emotion-lab/drawn/ and is also what devices without 3D graphics are offered.

In 3D, students tap the ground, use a thumb joystick, W A S D, or the "Walk there for me" button. Both versions read the same `content.js`, `story.js` and `scenes.js` and share saved progress, so teaching content only has to be edited once.

- `js/ui.js`: start page, conversations, questions, notes
- `js/world.js`: walking, camera, controls, lighting
- `js/places.js`: the nine places and where people stand (`stops`, by index of the beat in `story.js`)
- `js/actor.js`: how people move, look, blink, nod and speak
- `js/kit.js`: walls, furniture, light
- `chars`, `anims`: figures and motion capture from the Microsoft Rocketbox library (MIT, see `chars/LICENSE-ROCKETBOX.md`), changed and compressed; `.m.glb` files are the smaller phone versions
- `lib`: three.js and N8AO, bundled

The figures are stock characters, not likenesses. If beats are added to or removed from a scene in `story.js`, check the `from` numbers of its stops in `places.js`.

To try it locally, serve the folder (for example `python3 -m http.server`); opening the file directly won't work.

## Files

- `index.html`, `style.css`, `js/`: the 3D game
- `drawn/index.html`: engine and styles of the drawn version
- `story.js`: the scene scripts and word bank
- `content.js`: exam questions, writing coach, sample answers
- `scenes.js`: illustrations, characters, lab notes, citations

No build step and no tracking. Progress is stored only in the browser.
