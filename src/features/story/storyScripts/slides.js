// src/features/story/storyScripts/slides.js
//
// All 4 story slides for "The Fun Fair Countdown".
// No artwork has been supplied yet — StoryPhase renders a blank
// placeholder frame per slide instead of a photo (see SlideImage in
// StoryPhase.jsx). Drop real PNGs into src/assets/story/ later
// (1.png – 4.png) and they will be picked up automatically —
// see src/assets/story/README.md for the exact recommended size.

export const STORY_SLIDES = [
  {
    title: "Leo's Ticket Trouble 🎟️",
    text: "Leo is running the ticket booth at the Sunnyville Fun Fair, and the old digital counter just flashed a huge number of tickets sold today — but the digits are all bunched together and Leo can't tell what it actually says! He knows it has a 4, a 7, a 3, an 8, and a 2 on the display, in that order.",
    highlight: "🤔  What number is really on the counter?",
    answer: null,
    narrationIdx: 0,
  },
  {
    title: 'Maya Reads the Chart 🔢',
    text: 'Maya grabs a place value chart and lines up the digits under their columns — Ten Thousands, Thousands, Hundreds, Tens, Ones. "Easy!" she says. "That\'s forty-seven thousand, three hundred eighty-two — 47,382 tickets!"',
    highlight: '🔢  47,382 = 40,000 + 7,000 + 300 + 80 + 2',
    answer: null,
    narrationIdx: 1,
  },
  {
    title: 'Pip Explains the Value 🦉',
    text: 'Pip the Owl swoops onto the counter. "Here\'s the secret — the very same digit is worth something different depending on where it sits! That 7 isn\'t just \'seven\' — sitting in the thousands place, it\'s really worth seven thousand!"',
    highlight: '🧩  Same digit, different spot, different value!',
    answer: null,
    narrationIdx: 2,
  },
  {
    title: 'Leo Never Gets Mixed Up Again 🎉',
    text: 'Leo beams and announces the total to the fair manager: "47,382 tickets sold today!" He high-fives Maya and thanks Pip. "Now I\'ll always check the place value chart before reading a big number!"',
    highlight: '🚀  Start from the biggest place — then read the rest!',
    answer: null,
    narrationIdx: 3,
  },
];
