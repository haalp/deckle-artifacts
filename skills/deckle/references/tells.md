# Tells

The catalogue the linter works from. Rule ids match `scripts/sloplint.mjs`. Rules marked *(by eye)* have no automated check.

## Blockers: never ship

| id | What | Fix |
| --- | --- | --- |
| `placeholder-text` | Lorem ipsum or other filler | Use real content, or ask for it |
| `invented-facts` *(by eye)* | Made-up testimonials, metrics, customer logos, prices, people | Remove, or label clearly as sample data |
| `img-alt` | `<img>` without `alt` | Describe it, or `alt=""` if decorative |
| `focus-removed` | `outline: none` with no `:focus-visible` replacement | Give keyboard focus a visible state |
| `motion-unguarded` | Animation or transition with no `prefers-reduced-motion` handling | Wrap motion in the media query |
| `hidden-at-rest` | Content at `opacity: 0` waiting for an IntersectionObserver | Start visible; animate from the resting state |
| `no-page-background` | No background set on `html` or `body` | Set it from a token; the host's background shows through otherwise |
| `storage-unguarded` | `localStorage` or `sessionStorage` without `try/catch` | Wrap every read and write; keep state in memory too |
| `no-viewport` | No viewport meta tag | Add `width=device-width, initial-scale=1` |
| `contrast` | Body text under 4.5:1 in either palette (the linter checks `body` colours through the tokens; check secondary text by eye) | Adjust the token, check both themes |
| `phone-broken` *(by eye)* | Sideways page scroll or clipped text at 400px | Wrap, stack, or scroll the one wide element |

## Defaults: ship only with a reason

| id | What | Why it reads as generated |
| --- | --- | --- |
| `stock-font` | Inter, Roboto, Poppins, Montserrat, Open Sans, Space Grotesk as the leading face | The unchosen choice |
| `stock-purple` | Purple or indigo gradients, the indigo-500 family as accent | The most common generated palette |
| `gradient-text` | `background-clip: text` headlines | Decoration standing in for hierarchy |
| `emoji-markers` | Emoji in headings, or leading list items and buttons | Stand-in for icons and for structure |
| `eyebrow-stack` | Small tracked uppercase label above heading after heading | A rhythm copied from templates |
| `viewport-hero` | `height: 100vh` sections | Pushes the content out of the first frame; breaks in an embedded frame |
| `no-tokens` | No custom properties in `:root` | No plan was made |
| `theme-by-accident` | Neither a dark-mode block nor an explicit `color-scheme` | Half the viewers get an unreadable page |
| `theme-attr` | Handles `prefers-color-scheme` but not `[data-theme]` | The host's theme toggle is ignored |
| `unpinned-cdn` | `@latest` or a versionless CDN URL | Breaks later without anyone touching it |
| `raw-scrollbar` | A scroll region with the browser's default scrollbar | A white bar on a dark panel says web page, not app |
| `chrome-scroll` *(by eye)* | A tab bar, toolbar or status strip that scrolls sideways | Too many items; an app's chrome fits its window |
| `page-scroll` *(by eye)* | The whole app scrolls at desktop size | It is a web page wearing an app's clothes |
| `still-life` *(by eye)* | An app with no motion at all, or only stock motion (fade-up, hover lift) | Reads as a mock-up; see `motion.md` |
| `stock-copy` | "Elevate", "Seamless", "Unlock the power", "Welcome to", "In today's fast-paced world" | Says nothing about this subject |
| `stock-names` | John Doe, Jane Doe, Acme Corp | Filler identity |
| `wide-unscrolled` | Tables or `<pre>` with no `overflow-x` container | Sideways page scroll on a phone |
| `side-stripe` | A thick coloured border down the left edge of a card or callout | The stock way to make a box look important |
| `pulse-dot` | A pulsing "live" dot | Motion standing in for a real status |
| `nested-cards` *(by eye)* | A card inside a card inside a card | Containers used in place of spacing |
| `icon-tiles` *(by eye)* | A feature list made of icons in tinted rounded squares | The same list on every generated page |
| `italic-serif-hero` *(by eye)* | One italic serif word dropped into a sans headline | This year's replacement for gradient text |
| `retro-reflex` *(by eye)* | Cassettes, typewriters, paper, brass and wax by habit, when nobody asked for nostalgia | The attic is a default too; see "Now, not then" in `concepts.md` |
| `same-silhouette` *(by eye)* | Two artifacts in a row that squint to the same outline | Recolouring is not a new design |
| `panel-reflex` *(by eye)* | Rail, stage and inspector by habit, for something that is really one object | The quiet default of app design; see `concepts.md` |
| `costume` *(by eye)* | An object metaphor whose parts do nothing: a cassette that is only a picture behind a countdown | Decoration, not a concept |
| `no-hero` *(by eye)* | Nothing on the stage that someone would screenshot; delete any one element and little changes | A form with a table, however tidy |
| `os-cosplay` *(by eye)* | Imitating the look of the system's own apps when nobody asked for it | Native behaviour is the goal; a borrowed look is another default |
| `one-depth` *(by eye)* | Everything on a single flat plane, no sense of where the light is | Reads as a wireframe |
| `halo-glow` *(by eye)* | Glow or blur behind things that do not emit light | Decoration standing in for material |
| `flat-empty` *(by eye)* | Large areas of one flat colour with nothing in them | The stage was never filled |
| `document-default` *(by eye)* | A centred column of headings, paragraphs and tables when a tool was asked for | The quiet kind of generic: correct, anonymous, not an app |
| `evenly-medium` *(by eye)* | Every number and box the same size and weight, nothing large | No decision about what matters most |
| `empty-shell` *(by eye)* | An app that opens with nothing selected and "No items yet" | It shows the chrome, not the product |
| `card-grid` *(by eye)* | Three identical icon-title-blurb cards | The template's middle section |
| `everything-carded` *(by eye)* | Every group in the same rounded, shadowed box | No hierarchy between groups |
| `fake-chrome` *(by eye)* | Nav links that go nowhere, a footer with invented columns, a newsletter form that sends nothing | Furniture from a site this page is not |
| `stat-tiles` *(by eye)* | A row of big numbers opening a page whose point is not those numbers | Dashboard cosplay |

## Polish: never blocks

| id | What |
| --- | --- |
| `centered-everything` | `text-align: center` used four or more times |
| `shadow-everywhere` | Six or more `box-shadow` declarations |
| `glass` | `backdrop-filter: blur` |
| `colour-budget` | Saturated colours from more than three hue families |
| `shouting` | Three or more exclamation marks in the copy |
| `raw-colours` | More than twelve distinct hex values outside `:root` |
| `dash-asides` | Heavy em-dash use in copy |
| `title` | Missing, generic ("Dashboard", "Untitled"), or explained after a dash or colon |
| `numerals` *(by eye)* | Columns of digits without `tabular-nums` |
| `ragged-headings` *(by eye)* | Headings without `text-wrap: balance` |
| `inconsistent-siblings` *(by eye)* | Repeated cards or rows with different padding, edges or baselines |

## Allowing a Default

```html
<!-- deckle-allow: <rule-id> <reason of at least a few words> -->
```

The reason is for the next person who opens the file. Good reasons point outside the file: the user's request, an existing brand, a platform limit.
