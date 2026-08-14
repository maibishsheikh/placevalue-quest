# Drop story slide art here

This folder is intentionally empty — PlaceValueQuest ships with a placeholder
frame (see `SlideImage` in `src/features/story/StoryPhase.jsx`) until real
illustrations are ready. The app builds and runs perfectly with no files here.

When art is ready, name the four files to match `STORY_SLIDES` order in
`src/features/story/storyScripts/slides.js` and drop them straight into this
folder — no code changes needed, `StoryPhase.jsx` picks them up automatically
via `import.meta.glob`:

    1.png   — Leo's Ticket Trouble (the scrambled digital ticket counter)
    2.png   — Maya lines the digits up under a place value chart
    3.png   — Pip the Owl explains how a digit's value changes with its spot
    4.png   — Leo announces the total to the fair manager

Recommended size: 660 × 210 px (landscape, ~3.14:1 aspect ratio) — this
matches `.story-image-full`'s desktop frame exactly. object-fit: cover is
used, so anything close to that aspect ratio will crop gracefully; the frame
steps down to 175px tall at ≤768px and 140px tall at ≤480px automatically via
the existing CSS breakpoints, so a single landscape image works at every
screen size.

If you'd rather generate higher-resolution source art (recommended, for
crisp retina displays), generate at 2–2.5× that size and the same aspect
ratio, e.g. 1650 × 525 px, and it will scale down cleanly.
