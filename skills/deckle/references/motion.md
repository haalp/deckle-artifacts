# Motion

An app artifact moves. A still one reads as a mock-up. But stock motion (fade up on load, hover lift, a pulsing dot, a shimmer) is as generic as a purple gradient.

## Where motion comes from

Take it from how the subject behaves in the world.

| Subject | Its motion |
| --- | --- |
| A meter | A needle on a damped spring: it overshoots a little, then settles |
| A record shop | The disc slides out of the sleeve and turns |
| A kiln | Cones slump as heat rises; the display counts up |
| A drum machine | Keys light in step, exactly on the beat |
| A departure board | Flaps turn one after another |
| A scale or balance | It tips, swings back, comes to rest |
| A ledger | A row is struck through; a total recounts |

Ask: if this were an object on a desk, what part of it would move, and how heavy is that part?

## Three kinds, in this order

1. **Response.** Every control answers within 100ms: pressed, selected, toggled. Short, 80 to 160ms, no bounce.
2. **Continuity.** When the stage changes, the thing that changed travels there: a selection indicator slides to the new row, a number counts to its new value, a band stretches. 180 to 320ms.
3. **Signature.** One motion that belongs to this product and nobody else's. It has weight (a spring, inertia, a settle) and it is driven by real data, not by a timer.

One signature motion per app. Do not animate everything.

## How

- Springs: integrate position and velocity each frame (`v = (v + (target - x) * k) * damping`). Stop the loop when it settles.
- Counting numbers: tween the value, keep `tabular-nums` so digits do not jitter.
- Layout stays put. Animate `transform` and `opacity`, or redraw an SVG or canvas. Do not animate width or height of regions.
- Motion never blocks input. The user can act while something is still settling.

## Rules

- Guard all of it: under `prefers-reduced-motion: reduce`, jump to the final state. In CSS, put transitions inside `@media (prefers-reduced-motion: no-preference)`.
- Start from a visible, complete state. Nothing waits for an animation to become readable.
- No entrance choreography on load. The app is simply there.
- No looping decoration. Something loops only while a real process is running (playback, a firing in progress).

## Stock motion to avoid without a reason

Fade-and-rise on scroll, staggered card entrances, hover lift with a growing shadow, pulsing status dots, shimmering skeletons with nothing loading, typewriter text, parallax, a gradient that drifts.
