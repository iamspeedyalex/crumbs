# Decisions

The main choices behind Crumbs and, where it helps, why they were made. Grouped by date, newest at the bottom.

## 2026-11-25

- **Rubber ducking is the core.** Crumbs helps people think through problems themselves, so it asks questions instead of giving answers.

- **No AI by default; a large bank of lines instead.** Private, offline, free, instant and predictable.

- **npm package is `crumbs-duck`; the command is `crumbs`.**

- **Private by default.** Crumbs is meant to react to what happens in people's terminals, so trust comes first: it keeps as little as possible. Anything that keeps or shares more is opt-in, and Crumbs always works with all of it turned off.

- **Built with Ink.** React in the terminal.

## 2026-11-27

- **MIT license from the very first version.** Crumbs is open source from 0.1.0.

## 2026-11-28

- **No-network rule: Crumbs never connects to the internet on its own; anything that sends data out is something the person chooses to do themselves.** Privacy comes first, and it keeps Crumbs free with no server to pay for or secure.

- **Privacy claims are tested before they're published.** Automated tests prove each claim, and keep it true as the code changes.

## 2026-12-26

- **Written in TypeScript.** Types catch mistakes before Crumbs runs, like a misspelled name or a missing setting. TypeScript is only used while building, so people who install Crumbs get plain JavaScript.

- **Requires Node 22 or newer.** Ink 8 needs it. The `engines` field in `package.json` says so, so npm warns anyone installing Crumbs on an older version, though the install still goes ahead.

- **No React DevTools.** Ink can connect to React DevTools, a debugging app, while it runs, through an optional package. Crumbs leaves that package out, so it never opens that connection and the no-network rule stays true.

- **Every dependency is checked before it's added.** It needs a permissive license that works with MIT (like MIT, ISC, BSD or Apache-2.0, not GPL), and nothing in it may connect to the internet on its own. That keeps Crumbs free to use and keeps the no-network rule true as it grows.

## 2026-12-27

- **Ships as one bundled file.** Crumbs is bundled with esbuild into a single file that includes Ink, React and everything else it uses, keeping only the code it actually needs, plus a file holding every bundled package's license. It installs and starts faster than separate packages, and its dependencies are frozen at build time, so a bad future version of one can't reach people through an install. The tradeoff: dependency fixes only reach people when Crumbs is rebuilt and released.
