---
name: deckle-windows
description: Use when the user wants an artifact that looks and behaves like a native Windows 11 app, or wants to install an artifact as a Windows app (own window, tray icon, global shortcut, local files). Triggers on "Windows app", "Windows 11 style", "Fluent", "tray app", "make this a desktop app on Windows". Builds on the deckle skill.
---

# Deckle for Windows

This skill adds Windows manners to `deckle`. Load `deckle` first and follow all of it: pre-flight, form, direction, tokens, lint, one look. This file only changes what "the design language" and "the platform" mean.

## 1. Speak Windows 11

Read the Windows 11 section of `deckle/references/languages.md`. In short:

- Segoe UI Variable at 14px, with a system fallback. Page titles at 28px semibold.
- A tinted base layer with lighter content layers on top. 1px strokes in place of shadows.
- 4px radius on controls, 8px on cards and the content layer.
- Navigation pane on the left; the selected item carries a short accent pill on its leading edge.
- Text boxes with a stronger bottom edge that becomes the accent on focus.
- Command bar at the top of the page. Info bars for status, with words as well as colour.
- No fake window chrome. Never paint minimise, maximise and close buttons.

## 2. Windows manners

| Thing | On Windows |
| --- | --- |
| Shortcuts | Ctrl key. Show them as `Ctrl+K`, `Ctrl+F`. Alt reveals access keys |
| Dialog buttons | Primary on the left, Cancel on the right |
| Settings | A page in the navigation pane, at the bottom |
| Selection in a list | Subtle fill plus the accent pill |
| Accent colour | The user's choice on Windows. Pick one on purpose; do not default to the stock blue |
| File names | Not case-sensitive, and some characters are not allowed. Tools that touch files must respect that |
| Background utility | A tray icon with a small flyout, not a full window |

## 3. Still original

Fluent gives you the layers and the controls. The page layer is yours: put the product's own instrument, proof, diagram or scale there, and one motion with weight (`deckle/references/motion.md`). A navigation pane next to a settings form is Windows' own kind of generic.

## 4. Installing it as a real app

When the session's Artifact tool offers a desktop capability, an artifact can be installed from the Claude desktop app as a Windows app with its own window and icon, and can use menus, a tray item, global shortcuts, notifications and local files.

1. Build an ordinary artifact first, following this skill.
2. Ask the Artifact tool to describe its desktop capability and read what it returns before writing any code against it. Do not write that API from memory; it changes.
3. Declare only the permissions the app uses. Each one can prompt the person.
4. Design for absence: the page must still work in a browser tab, with the desktop features lighting up only when they are available.
5. Tell the person to install it from the Claude desktop app. Do not claim it is installed.

If the session has no such capability, say so and deliver the artifact as a window-filling app in the Windows language.
