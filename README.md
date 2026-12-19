# See N Say Storymaker

A static web toy that builds a random sentence from five word groups and
reads it aloud with the browser's speech synthesis.

Live demo: https://gandhiyakshi123.github.io/see-n-say-storymaker/

## Run it

Open `index.html` in a browser, or serve the folder:

```bash
npx serve .
```

## How to use

- **Buttons 1–5** pick a random word for each part of the sentence
  (who, action, describing word, what, where). Each pick is spoken aloud.
- **Create a Story** finishes your sentence: any parts you haven't picked
  yet are filled in randomly, then the completed story is shown with
  punctuation and spoken aloud.
- **Create Random Story** picks every part at random, shows the story,
  and speaks it.
- **Speak Story** reads your current completed story aloud. If the story
  isn't finished, it tells you which buttons still need picking instead.
  If your browser doesn't support speech synthesis, the story is shown as
  text with a note.
- **Reset** clears the story so you can start over.

Originally built for COMP1073 Client-Side JavaScript (2022); random-picker
and HTML nesting fixes applied in 2026, plus Speak Story / Create a Story
behaviour fixes in 2026.
