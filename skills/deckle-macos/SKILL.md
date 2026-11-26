---
name: deckle-macos
description: Use when an artifact should behave like a proper Mac app while keeping its own original look - Mac shortcuts and menus, button order, settings, window and menu bar behaviour - or when installing an artifact as a Mac app. Triggers on "Mac app", "for macOS", "menu bar app", "make this a desktop app on my Mac", "should feel native on Mac". Builds on the deckle skill. It does not mean copying the look of Apple's own apps.
---

# Deckle for macOS

**The Mac decides how the app behaves. Deckle decides how it looks.**

The best third-party Mac apps are unmistakably their own in look and completely native in behaviour. That is the target. Load `deckle` first and follow all of it for the design: language, hero, craft, lint, the bar. This skill adds only the behaviour a Mac user relies on.

Do not imitate the system's own apps (grey source list, stock toolbar, system font everywhere) unless the user asks for exactly that; `deckle/references/languages.md` has a short note for that case.

## 1. Keyboard

| Action | On the Mac |
| --- | --- |
| Commands | Command key. Written with glyphs and no plus signs, modifiers in the order `⌃⌥⇧⌘`: `⌘K`, `⇧⌘Z` |
| Fine or alternate action | Option (`⌥`) |
| Settings | `⌘,` |
| Find | `⌘F` |
| Undo, redo | `⌘Z`, `⇧⌘Z` |
| New, close | `⌘N`, `⌘W` |
| Confirm, cancel | Return activates the default button; Escape cancels |
| Lists | Arrow keys move the selection; Space previews or toggles; `⌘⌫` deletes the selected item |
| Quick command | `⌘K` is the common choice for a command palette |

Detect the platform and show the right hint, so the same artifact is correct in a browser on Windows too:

```js
const mac = /Mac|iPhone|iPad/.test(navigator.userAgentData?.platform || navigator.platform || "");
const hint = (apple, other) => (mac ? apple : other);           // hint("⌘K", "Ctrl+K")
addEventListener("keydown", (e) => {
  if ((mac ? e.metaKey : e.ctrlKey) && e.code === "KeyK") { e.preventDefault(); openPalette(); }
});
```

Use `e.code` for letter and digit shortcuts: with Option held, `e.key` is a different character.

## 2. Words and order

- **Title-style capitals** on buttons, menu items and window titles: "Copy New Names".
- An ellipsis on any command that needs more input before it acts: "Export…".
- **Default button on the right**, Cancel to its left. A destructive button sits apart from both.
- Button labels are verbs that say what happens. Never "Yes", "No" or a bare "OK" for a decision.
- Preferences are called **Settings**, and changes apply at once. There is no Save or Apply button.

## 3. Pointer and selection

- The arrow cursor over buttons and controls. The pointing hand is for links only.
- Text in the app's chrome is not selectable (`user-select: none`); content is.
- Secondary click opens a context menu for the thing under the pointer, with the same commands the menus have.
- Double-click opens. Drag reorders. Files can be dropped on the window.
- Scrolling regions use thin overlay-style scrollbars themed from the tokens.

## 4. System settings to respect

| Setting | In CSS |
| --- | --- |
| Appearance | `prefers-color-scheme`, unless the language is single-theme on purpose |
| Reduce motion | `prefers-reduced-motion: reduce`: jump to the final state |
| Increase contrast | `prefers-contrast: more`: stronger borders and text |
| Reduce transparency | `prefers-reduced-transparency: reduce`: solid fills in place of blur |

## 5. Window and menu bar

- **Never draw window chrome.** No traffic lights, no fake title bar. The real window has them.
- Leave the top edge of the layout free of small targets, so nothing fights the title bar when installed.
- The layout holds from about 900 by 600 up to full screen without scrolling.
- Every command in the interface also exists in a menu: the app menu (About, Settings…, Quit), then File, Edit, View, Window, Help as needed.
- A background utility is a **menu bar item** with a small panel, not a full window.

## 6. Installing it as a real app

When the session's Artifact tool offers a desktop capability, an artifact can be installed from the Claude desktop app as a Mac app with its own window and icon, and can use menus, a menu bar item, global shortcuts, notifications and local files.

1. Build an ordinary artifact first, following `deckle` and this skill.
2. Ask the Artifact tool to describe its desktop capability and read what it returns before writing code against it. Do not write that API from memory; it changes.
3. Declare only the permissions the app uses. Each one can prompt the person.
4. Design for absence: the page still works in a browser tab, and desktop features light up only when they are available.
5. Tell the person to install it from the Claude desktop app. Do not claim it is installed.

If the session has no such capability, say so and deliver the artifact as a window-filling app.

## 7. Check before shipping

- Shortcut hints show `⌘` glyphs on a Mac and the shortcuts work.
- Button order and capitalisation are the Mac's.
- No painted window chrome, no hand cursor on buttons.
- Reduce motion and both appearances behave.
- It still looks like nothing else: run the bar in `deckle/references/craft.md`.
