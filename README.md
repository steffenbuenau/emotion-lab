# Emotion Lab

A story-based study game for PHIL 2100 on two readings: Martha Nussbaum, "Emotions as Judgments of Value and Importance", and Jesse Prinz, "Embodied Emotions" (both in R. C. Solomon, ed., *Thinking about Feeling*, Oxford University Press, 2004).

Play it: https://steffenbuenau.github.io/emotion-lab/

## How it works

There are three missions, one per exam question, each with three short scenes. Students meet the thinkers in the places they belong to, answer their questions, and collect margin notes (page number plus keyword) to copy into their printed texts. Missed questions come back. Each mission ends with decoding the exam question, planning the answer, writing or dictating it with a live coach, and building a question for class. Every scene closes with lab notes on real studies and full citations.

The readings themselves are not included. Characters are illustrations, and their lines paraphrase the readings. Words in quotation marks are quoted with page numbers.

## The 3D version

`walk/` holds a walkable 3D version of the same nine scenes, made for phones first: https://steffenbuenau.github.io/emotion-lab/walk/

Students tap the ground, use a thumb joystick, W A S D, or the "Walk there for me" button. It reads the same `content.js`, `story.js` and `scenes.js`, and shares progress with the drawn version, so teaching content only has to be edited once.

- `walk/js/ui.js`: start page, conversations, questions, notes
- `walk/js/world.js`: walking, camera, controls, lighting
- `walk/js/places.js`: the nine places and where people stand (`stops`, by index of the beat in `story.js`)
- `walk/js/actor.js`: how people move, look, blink, nod and speak
- `walk/js/kit.js`: walls, furniture, light
- `walk/chars`, `walk/anims`: figures and motion capture from the Microsoft Rocketbox library (MIT, see `walk/chars/LICENSE-ROCKETBOX.md`), changed and compressed; `.m.glb` files are the smaller phone versions
- `walk/lib`: three.js and N8AO, bundled

The figures are stock characters, not likenesses. If beats are added to or removed from a scene in `story.js`, check the `from` numbers of its stops in `places.js`.

To try it locally, serve the folder (for example `python3 -m http.server`); opening the file directly won't work.

## Files

- `index.html`: engine and styles
- `story.js`: the scene scripts and word bank
- `content.js`: exam questions, writing coach, sample answers
- `scenes.js`: illustrations, characters, lab notes, citations

No build step and no tracking. Progress is stored only in the browser.
