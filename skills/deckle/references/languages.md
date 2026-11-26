# Design languages

The user may name a language: "make it look like a Mac app", "Windows 11 style", "brutalist", "soft and modern like the component libraries", "terminal". Their choice wins. The job is then to speak that language well and still add something that belongs only to this product.

Every language has a generic version of itself. Avoiding slop is not avoiding the language; it is avoiding its laziest form.

## How to work in any language

1. **Grammar.** Write down the language's rules before the code: materials, geometry (radius, borders, shadow), type, colour, density, motion. If you cannot state them, you do not know the language yet; look at real examples first.
2. **Its cliché.** Name the lazy version of this language. That is what you must not ship.
3. **Signature.** One thing drawn from the subject that the language's stock kit does not contain: an instrument, a scale, a diagram, a control shaped like the real object. The language supplies the chrome; the subject supplies the stage.
4. **Platform manners.** Follow the conventions people rely on (shortcuts, button order, where settings live). Never draw fake window chrome: no painted traffic lights, no fake title bar buttons.

## macOS

- **Grammar:** system font at 13px (`-apple-system, BlinkMacSystemFont, ...`), hairline separators, a tinted source list on the left, a unified toolbar, an inspector on the right. Controls are small: 6px radius, segmented controls, sliders, popovers. One accent colour marks selection and the default action. Light and dark, always.
- **Manners:** selection in a source list is a filled rounded row. Default button on the right, Cancel to its left. Shortcuts use the Command key. Preferences are called Settings. Cursor stays an arrow over buttons.
- **Cliché:** frosted glass over a gradient wallpaper, painted traffic lights, giant rounded cards, SF Symbols imitated badly.
- **Room for a signature:** the stage. Mac apps are quiet chrome around one rich view.

## Windows 11 (Fluent)

- **Grammar:** Segoe UI Variable at 14px, a tinted base layer with lighter content layers on top, 1px strokes in place of shadows, 4px radius on controls and 8px on cards. Navigation pane on the left whose selected item carries a short accent pill. Text boxes have a stronger bottom edge that turns into the accent on focus. Command bar across the top of the page. Info bars for status.
- **Manners:** primary button on the left of Cancel in dialogs. Shortcuts use Ctrl. Page titles are large (28px semibold). Density is a little looser than macOS.
- **Cliché:** the default blue accent on everything, acrylic blur everywhere, a hamburger menu that hides three items.
- **Room for a signature:** the content of the page layer, and the accent colour, which Windows users choose themselves.

## Soft modern

- **Grammar:** white or near-black page, large quiet tiles with generous radius (24px and up), a tight grotesk for headings, a mono face for small labels, pills for actions. Colour is almost absent. Each tile holds one idea.
- **Motion is part of the grammar:** one small object per screen behaves as if it had weight: a needle, a toggle, a stack, a dial.
- **Cliché:** a bento grid of stat tiles with nothing to do, grey-on-grey text, every tile the same size.
- **Room for a signature:** the physical object, and uneven tile sizes that follow importance.

## Neo-brutalism

- **Grammar:** flat saturated blocks, thick black borders, hard offset shadows with no blur, heavy grotesk type, visible structure. Loud on purpose.
- **Cliché:** the same yellow-pink-black trio with a tilted sticker, shadows on every element so nothing is in front.
- **Room for a signature:** colour blocks that encode something (grade, state, category), and one object drawn in the same flat manner.

## Swiss / editorial

- **Grammar:** a strict grid made visible with rules, one grotesk in two weights, very large type against very small, black and white with a single signal colour.
- **Cliché:** a huge word in the corner and nothing else thought through.
- **Room for a signature:** measurement. This language loves real numbers, scales and captions.

## Hardware panel

- **Grammar:** one painted surface, controls that look pressable, engraved-looking labels in capitals, a display that glows. Borders and insets follow how the object would be machined.
- **Cliché:** fake brushed-metal gradients and screws in the corners.
- **Room for a signature:** the control layout of the real device the product resembles.

## Terminal

- **Grammar:** one monospaced face, a character grid, box-drawing lines, colour used as status, keyboard first.
- **Cliché:** green on black with a blinking cursor and a typing animation.
- **Room for a signature:** dense, aligned data and real key bindings shown on screen.

## A language the list does not have

Do steps 1 to 4 above from real examples. If the user points at a reference site or kit, take its grammar (proportions, type scale, how states behave), not its artwork: do not copy its illustrations, logos, icons or exact screens, and do not paste its code unless its licence allows it and you credit it.
