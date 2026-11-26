# Component models

What each common component needs in order to work, whatever it looks like. The design language decides the skin; this file decides the behaviour. A component that looks distinctive and misses a state is still broken.

Every interactive component has these states: rest, hover, pressed, keyboard focus, selected or on, disabled. Draw all of them from tokens.

| Component | Anatomy | Must have | Keyboard |
| --- | --- | --- | --- |
| **Button** | Label, optional leading glyph | One primary per view. Label is a verb and says what happens. Pressed state answers at once | Enter, Space |
| **Segmented control** | Two to five mutually exclusive options | Selected segment clearly filled; it replaces the content in place | Arrow keys move, selection follows |
| **Source list / nav rail** | Group labels, rows, optional counts | Exactly one row selected. Counts are real | Up, Down; Enter opens |
| **List row / table row** | Primary text, secondary text, trailing value | Whole row is the target. Selected row is unmistakable. Numbers right-aligned, tabular | Up, Down |
| **Table** | Sticky header, rows, optional footer total | Column alignment by type. Empty and filtered-to-nothing states that say what to do | Tab into, arrows within |
| **Text field** | Label above or beside, value, hint or error below | A visible label, never placeholder only. Error says what is wrong and how to fix it | |
| **Search** | Field, result count | Filters as you type. Says how many matched. Clearing restores everything | Escape clears |
| **Slider** | Track, thumb, live value | The current value is shown as a number with its unit. Stops where the real thing has stops | Arrows step |
| **Toggle / switch** | Track, thumb, label | Label names the thing, not the state. Applies immediately | Space |
| **Stepper / number field** | Value, unit | Clamped to a sensible range. Tabular digits | Up, Down |
| **Inspector** | Grouped properties of the selected thing | Changes show on the stage at once. Groups have short labels | Tab order top to bottom |
| **Toolbar / command bar** | Title or context, a few commands, overflow | Fits the width. Extra commands go to an overflow menu. Never scrolls sideways | |
| **Tabs** | Two to six labels | All tabs fit. If they do not, there are too many: use a rail or a menu | Arrows |
| **Status / info bar** | One line of text, optional action | Says what is true now. Colour plus words, never colour alone | |
| **Dialog / sheet** | Title, body, actions | Only for a decision that blocks. Button order follows the platform | Escape cancels, Enter confirms |
| **Toast** | One line | Confirms something the user did. Goes away alone. Never the only place an error appears | |
| **Command palette** | Field, ranked results | Opens with the platform's shortcut. Every command in the app is reachable | Type, arrows, Enter |
| **Empty state** | One sentence, one action | Says what will appear here and how to make it appear | |
| **Meter / readout** | Large value, unit, scale | The scale is real. Thresholds are marked on it | |

## Fit, do not scroll

A desktop app does not show scrollbars in its chrome.

- Toolbars, tab bars, status strips and rails **fit the window**. If the items do not fit, there are too many: shorten labels, group them, or move the rest to an overflow menu. A scrolling tab bar is a web page habit.
- The page never scrolls at desktop size. Regions are sized so their content fits at 1440 by 900.
- A region scrolls only when its content is a list or document that grows without limit (stock, files, log, text). That is one region, vertical only.
- Where a scrollbar is allowed, style it to the theme (`scrollbar-width: thin; scrollbar-color: <thumb> transparent`). A default light scrollbar on a dark surface is a Blocker by eye.
- Horizontal scrolling exists only for content that is wide by nature (a timeline, a wide table at phone width) and never for navigation.

## Taking a component from a library or reference

Take the model: its anatomy, states and timing. Rebuild it in the artifact's own tokens and in plain HTML, CSS and script. Do not paste a library's source unless its licence allows it and the artifact credits it, and do not reproduce its illustrations or icons.
