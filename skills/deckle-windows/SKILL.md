---
name: deckle-windows
description: Use when an artifact should behave like a proper Windows app while keeping its own original look - Windows shortcuts, button order, settings, snapping, touch, contrast themes, file-name rules, tray behaviour - or when installing an artifact as a Windows app. Triggers on "Windows app", "for Windows", "tray app", "make this a desktop app on Windows", "should feel native on Windows". Builds on the deckle skill. It does not mean copying the look of Microsoft's own apps.
---

# Deckle for Windows

**Windows decides how the app behaves. Deckle decides how it looks.**

The best third-party Windows apps are unmistakably their own in look and completely native in behaviour. That is the target. Load `deckle` first and follow all of it for the design: language, hero, craft, lint, the bar. This skill adds only the behaviour a Windows user relies on.

Do not imitate the system's own apps (navigation pane, stock cards, Segoe everywhere) unless the user asks for exactly that; `deckle/references/languages.md` has a short note for that case.

## 1. Keyboard

| Action | On Windows |
| --- | --- |
| Commands | Ctrl key. Written with plus signs: `Ctrl+K`, `Ctrl+Shift+S` |
| Access keys | Alt reveals them; `Alt+1` style shortcuts suit switching tools |
| Find | `Ctrl+F` |
| Undo, redo | `Ctrl+Z`, `Ctrl+Y` |
| Rename, refresh | `F2`, `F5` |
| Confirm, cancel | Enter activates the default button; Esc cancels |
| Commit a form | `Ctrl+Enter` |
| Context menu | Right-click, `Shift+F10` or the Menu key |
| Lists | Arrow keys move; Space toggles; Delete removes |

Detect the platform and show the right hint, so the same artifact is correct on a Mac too:

```js
const mac = /Mac|iPhone|iPad/.test(navigator.userAgentData?.platform || navigator.platform || "");
const hint = (win, apple) => (mac ? apple : win);                // hint("Ctrl+Enter", "⌘↩")
addEventListener("keydown", (e) => {
  if ((mac ? e.metaKey : e.ctrlKey) && e.key === "Enter") { e.preventDefault(); commit(); }
});
```

Avoid shortcuts the browser owns when the artifact runs in a tab (`Ctrl+Shift+C`, `Ctrl+T`, `Ctrl+W`). Use `e.code` for letters and digits.

## 2. Words and order

- **Sentence case** on buttons, menu items and titles: "Copy new names".
- **Primary button on the left**, Cancel on the right.
- Button labels are verbs that say what happens.
- Settings is a place in the app, and changes apply at once.

## 3. Pointer, touch and pen

- Many Windows PCs have touch screens. Targets are at least **40 by 40 pixels**.
- Right-click and long press both open the context menu.
- Hover is a bonus, never the only way to reveal something.
- Scrolling regions use thin scrollbars themed from the tokens.

## 4. Snapping and scaling

- Windows users snap apps to half, a third or a quarter of the screen all day. The layout must hold from about **500 pixels wide** up to full screen, re-arranging without sideways scroll.
- Text scaling goes to 225%. Size in `rem`, let rows grow, never fix heights on things that contain text.

## 5. System settings to respect

| Setting | In CSS |
| --- | --- |
| Light and dark mode | `prefers-color-scheme`, unless the language is single-theme on purpose |
| Animation effects off | `prefers-reduced-motion: reduce`: jump to the final state |
| Contrast themes | `forced-colors: active`: let system colours through (`Canvas`, `CanvasText`, `Highlight`, `ButtonText`), keep borders on anything that relied on a background colour, and never carry meaning by colour alone |
| Accent colour | The user's choice. Use it only if the language has a natural place for it |

Under `forced-colors` most of the original look is replaced by the user's theme. That is correct. The job is that nothing becomes unreadable or unlabelled.

## 6. Files

Anything that reads, writes or names files follows the file system's rules:

- Names are **not case-sensitive**: `Notes.txt` and `notes.txt` are the same file.
- Not allowed in a name: `< > : " / \ | ? *`.
- Reserved names, with or without an extension: `CON`, `PRN`, `AUX`, `NUL`, `COM1` to `COM9`, `LPT1` to `LPT9`.
- A name cannot end in a space or a dot.
- Paths use backslashes and very long paths can fail.

Check these before the user finds out the hard way, and say which rule a name breaks.

## 7. Window and tray

- **Never draw window chrome.** No painted minimise, maximise and close buttons. The real window has them.
- Leave the top edge of the layout free of small targets, so nothing fights the title bar when installed.
- A background utility is a **tray icon** with a small flyout, not a full window.

## 8. Installing it as a real app

When the session's Artifact tool offers a desktop capability, an artifact can be installed from the Claude desktop app as a Windows app with its own window and icon, and can use menus, a tray item, global shortcuts, notifications and local files.

1. Build an ordinary artifact first, following `deckle` and this skill.
2. Ask the Artifact tool to describe its desktop capability and read what it returns before writing code against it. Do not write that API from memory; it changes.
3. Declare only the permissions the app uses. Each one can prompt the person.
4. Design for absence: the page still works in a browser tab, and desktop features light up only when they are available.
5. Tell the person to install it from the Claude desktop app. Do not claim it is installed.

If the session has no such capability, say so and deliver the artifact as a window-filling app.

## 9. Check before shipping

- Shortcut hints read `Ctrl+…` on Windows and the shortcuts work.
- Sentence case, primary button on the left.
- Holds at 500 pixels wide; targets are 40 pixels.
- Readable under a contrast theme.
- File names are checked against the rules above.
- It still looks like nothing else: run the bar in `deckle/references/craft.md`.
