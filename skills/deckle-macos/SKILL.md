---
name: deckle-macos
description: Use when the user wants an artifact that looks and behaves like a native Mac app, or wants to install an artifact as a Mac app (own window, menu bar item, global shortcut, local files). Triggers on "Mac app", "macOS style", "like a native Mac app", "menu bar app", "make this a desktop app on my Mac". Builds on the deckle skill.
---

# Deckle for macOS

This skill adds Mac manners to `deckle`. Load `deckle` first and follow all of it: pre-flight, form, direction, tokens, lint, one look. This file only changes what "the design language" and "the platform" mean.

## 1. Speak macOS

Read the macOS section of `deckle/references/languages.md`. In short:

- System font at 13px. Hairline separators. Small controls with 6px radius.
- Three regions as needed: tinted source list, content with a unified toolbar, inspector.
- One accent colour for selection and the default action. Light and dark, both designed.
- The arrow cursor over buttons. No hover lift, no pointer hand on controls.
- No fake window chrome. Never paint traffic lights or a title bar; the real window has them.

## 2. Mac manners

| Thing | On the Mac |
| --- | --- |
| Shortcuts | Command key. Show them as `⌘K`, `⌘,`, `⌘F`. Settings is `⌘,` |
| Dialog buttons | Default on the right, Cancel to its left |
| Preferences | Called Settings, opened from the app menu |
| Selection in a list | Filled rounded row in the accent colour |
| Destructive actions | Ask first, name the thing, and say whether it can be undone |
| Menus | Sentence-style groups: File, Edit, View, Window, Help. Every command in the UI also lives in a menu |
| Background utility | A menu bar item with a small popover, not a full window |

## 3. Still original

A Mac app is quiet chrome around one rich view. Spend the originality on the stage: the instrument, scale, drawing or control that only this product has, and one motion with weight (`deckle/references/motion.md`). An app that is only correct controls on a white window is the Mac's own kind of generic.

## 4. Installing it as a real app

When the session's Artifact tool offers a desktop capability, an artifact can be installed from the Claude desktop app as a Mac app with its own window and icon, and can use menus, a menu bar item, global shortcuts, notifications and local files.

1. Build an ordinary artifact first, following this skill.
2. Ask the Artifact tool to describe its desktop capability and read what it returns before writing any code against it. Do not write that API from memory; it changes.
3. Declare only the permissions the app uses. Each one can prompt the person.
4. Design for absence: the page must still work in a browser tab, with the desktop features lighting up only when they are available.
5. Tell the person to install it from the Claude desktop app. Do not claim it is installed.

If the session has no such capability, say so and deliver the artifact as a window-filling app in the Mac language.
