\# Decisions

&#x20;

One line per decision, with the reason. Newest at the bottom.

&#x20;

\## 2026-11-25

&#x20;

\- \*\*Rubber ducking is the core.\*\* Crumbs helps people think through problems themselves, so it asks questions instead of giving answers.

\- \*\*Three modes: Socratic, cheerleader, dry and sarcastic.\*\* Same job, different personalities, so people can pick what suits them.

\- \*\*No AI by default; a large bank of lines instead.\*\* Private, offline, free, instant and predictable. AI replies are an optional extra.

\- \*\*Named Crumbs, forever.\*\* Short and memorable. The name stays the same whatever the duck looks like. Ruled out names close to "Rex" to keep distance from Superlogical's product, and the Socrates puns for being too obvious or too obscure.

\- \*\*npm package is `crumbs-duck`; the command is `crumbs`.\*\* Plain `crumbs` is taken by an abandoned 12-year-old package that npm won't reassign.

\- \*\*Repo is Crumbs, starting as a folder in Rex Playgrounds.\*\* It graduates to its own repo if it grows. (Replaced on 2026-11-27: Crumbs gets its own repo from the start.)

\- \*\*Stays still by default, with subtle idle movement only.\*\* Constant motion is distracting while people focus.

\- \*\*No pop-ups.\*\* Interrupting someone who's focused is a UX problem.

\- \*\*Celebrations are a color-shifting dance, not fireworks.\*\* Reuses the duck, fits the pane, and smooth color blends avoid any flashing.

\- \*\*Reduced motion setting.\*\* Anyone can turn the dance off.

\- \*\*Private by default.\*\* It watches people's shells, so trust has to come first: minimal logging, opt-in pane reading, per-shell opt-out, redaction.

\- \*\*Hooks report events to a shared file instead of the duck watching panes.\*\* Works across every shell and pane, and other tools can plug in.

\- \*\*Core plus integrations.\*\* Works in any terminal; Rex extras turn on only in Rex and are skipped quietly elsewhere. More users without losing the Rex features.

\- \*\*Zsh support right after bash.\*\* Rex launched on macOS first, so much of the Rex community is on Macs.

\- \*\*Art is separate from logic, with anchor points per pose.\*\* Lets the look change without touching behavior, makes interactions accurate, and enables community art packs.

\- \*\*Built with Ink.\*\* React in the terminal, reusing React skills.

\- \*\*Light documentation.\*\* README, CHANGELOG, DECISIONS and LICENSE. Time goes into the code.

\- \*\*Feeding is free, not earned.\*\* It's there just for fun, any time, not as a reward for tests or commits.

\- \*\*The crumb is tossed in an arc with a couple of bounces.\*\* A straight drop would be boring.

\- \*\*Two eating styles: tip and peck.\*\* Tip is funnier; peck is more natural. A config option, or random.

\- \*\*New feeds wait until the eating animation finishes.\*\* Resetting mid-animation would leave the duck away from its spot and create edge cases. Waiting is simpler and less likely to break.

\- \*\*Crumbs has a home spot it always returns to, instead of wandering constantly.\*\* Unlike pets that walk around all the time, Crumbs talks to you, so it should be easy to find. It still leaves home to eat, celebrate, or move around a little, then comes back. How much extra moving around it does is still to be decided.

\- \*\*The home spot is a setting (left, center or right; top or bottom).\*\* Fits wherever the pane sits in someone's layout and their own preference.

\- \*\*Eating starts based on distance, not time.\*\* Crumbs walks until its beak is within reach of the crumb, so the nom always lines up, whatever the landing spot, pane size or art pack. Each eating style has its own reach (tip reaches farther than peck), worked out from the beak anchor in the standing and eating poses. If the crumb lands within reach, Crumbs eats without walking.

\- \*\*Movement is separate from the waddle.\*\* Crumbs calculates its exact stopping spot as soon as the crumb lands (crumb position minus reach), then moves one column per tick until it's there. The waddle frames only alternate for looks and never decide distance. On arrival it switches straight to the standing pose. No gaps, no overshooting, in any pane or art pack. The walk home works the same way.

\- \*\*Positions are stored as fractions and rounded only when drawn.\*\* Gives smooth speeds, gentle easing in and out, and natural arcs and bounces, even though the screen is made of whole cells.

\- \*\*The crumb moves in finer steps than the duck.\*\* Drawn with braille dots (2 across, 4 down per cell), the tossed crumb moves in half-cell and quarter-cell steps for a smooth arc. The duck moves in whole columns. In terminals that can show images, both can move pixel by pixel later.

\## 2026-11-27

&#x20;

\- \*\*The duck is drawn with half-block characters and ANSI color, not plain ASCII art.\*\* Each cell holds two square pixels, so the duck is a grid of colored squares instead of characters picked for their shape. Ink writes the color codes. The Phase 0 hello duck stays plain ASCII, since it's the simplest thing that works everywhere.

\- \*\*A small fixed set of muted shades per duck type, about 6 to 8.\*\* Gives a retro look, with detail coming from pixels, outlines and one light and one dark shade. Muted tones keep the duck from pulling attention away from other panes.

\- \*\*Exact 24-bit colors, not the terminal's 16 theme colors.\*\* The 16 basic colors change with each person's terminal theme, so the duck could come out the wrong color. 24-bit keeps it the same everywhere.

\- \*\*Start with one duck type: phosphor white.\*\* One glowing color in a few brightness levels, like the earliest computer screens. Calmer than a multi-color duck, and it doesn't distract from other panes. Get a working duck first; the other types come in layer 9. Replaces classic yellow as the starting look.

\- \*\*Drawings use color roles, not exact colors.\*\* Roles: outline, beak outline, body, shadow, highlight, beak and feet, eye, eye glint, blush. In phosphor white each role is a brightness level of one color; in other duck types it can be a different color. Adding a duck type later is just a new palette, with no redrawing.

\- \*\*The "big head" duck is the chosen design.\*\* A big head about as large as the body, a large eye with a bright glint, a tiny beak and a dim blush spot: the classic tricks that make small pixel characters read as cute. Tried and passed on: a bigger body with a smaller head, a taller eye, a bigger tail, a rounder beak, the head shifted forward, and slightly smaller and bigger heads. The pixel grid is saved in duck-art.md.

\- \*\*Glow halo is a setting (on or off).\*\* A ring of very dim pixels around the duck fakes the old screen glow, since terminals can't blur. It's worked out in code from the duck's shape, so no art pack has to draw it.

\- \*\*Brightness is fixed at full, with no setting.\*\* Full brightness looked best, and one fewer setting keeps things simple. Replaces the earlier brightness setting.

\- \*\*Feeding poses come mostly from code.\*\* Facing left is the standing drawing mirrored, and the fully tipped pose is the standing drawing rotated 90 degrees, which puts the big head's beak right at the crumb. Hand-drawn: the halfway tip, the peck (a forward lean, since a rubber duck has no neck), nibbling, blinking and the waddle.

\- \*\*The first version uses ANSI half-blocks, and they stay the fallback for good.\*\* Compared ASCII, ANSI shading blocks, half-blocks and image sprites. Half-blocks look good and work in nearly every modern terminal. When image sprites come later (layer 15), any terminal without image support falls back to half-blocks, so Crumbs always both works and looks good. ASCII stays a planned optional art style, not the fallback, since every ASCII pose would need redrawing by hand and loses detail.

\- \*\*MIT license from the very first version.\*\* Crumbs is open source from 0.1.0 instead of after the repo exists. The copyright line is "Alex Harris", the usual practice; the GitHub handle isn't needed there.

\- \*\*One repo per project, and Crumbs gets its own public repo now.\*\* GitHub sets visibility per repo, not per folder, so one shared playground repo can't mix public and private projects. Its own repo also gives Crumbs its own page, stars, issues and releases, with no moving it out later. Replaces "starting as a folder in Rex Playgrounds".

\- \*\*`rex-play` stays a plain parent folder on disk, not a repo.\*\* Each project folder inside it is its own repo. Repos inside a repo cause confusing problems.

\- \*\*What Crumbs says goes in a clean text box, not a speech bubble.\*\* A thin rounded border with the line inside, along the top of the pane (or the bottom if the home spot is at the top). It looks cleaner and calmer than a cartoon bubble, is simpler to draw in a terminal, and doesn't have to follow the duck around. Replaces "speech bubble" everywhere.

\- \*\*The beak's outline has its own color role.\*\* A flat style with no outlines can then hide the beak's outline while the body's edge stays body-colored, so the beak stays tiny in every look.

\- \*\*Three duck types to keep: phosphor white (the default), flat yellow and shaded yellow.\*\* All three looked good on the chosen duck. More duck types can still come later. Flat yellow and shaded yellow replace the earlier "classic yellow" idea. Palettes are in duck-art.md.

\- \*\*The text box stays the same size, whatever the reply length.\*\* It's as wide as the pane allows and always two lines tall, matching the earlier mockup: a thin, rounded, dim gray border with plain text inside. A box that grows and shrinks would push the duck around and feel jumpy.

\- \*\*Longer replies split into pages instead of growing the box.\*\* Text wraps at whole words, two lines per page. A small page counter such as "1/3 ›" sits in the box's bottom-right border, and only shows when there's more than one page. Pages turn by themselves after a reading time based on the number of words (at least a few seconds). The last page stays until Crumbs says something new. Pages are easy to read, never cut words off, and need no scrolling. Manual page controls are below.

\- \*\*Lines in the line bank are written to fit on one page.\*\* Most should fit in one or two lines in a normal-width pane, so paging is mainly for narrow panes and optional AI replies.

\- \*\*Page controls work from Crumbs' pane and from any shell.\*\* In Crumbs' pane: → or Space for the next page, ← for the previous one. A terminal only sends keys to the focused pane, so from other panes there are `crumbs next` and `crumbs back`, which write to the shared events file Crumbs already watches. `crumbs setup` can also offer opt-in shell shortcut keys for these (bash `bind -x`, zsh `bindkey`) using an unusual combination that won't clash. Shell shortcuts don't reach panes running full-screen programs such as Claude Code; there, auto-advance covers it. A Rex shortcut that works from any pane could be a Rex extra later, if Rex's config allows it.

\- \*\*Turning a page by hand pauses auto-advance for that reply.\*\* Otherwise going back to reread a page would get interrupted when it flips forward on its own.

\- \*\*Crumbs never touches agent panes.\*\* Anything that grabbed keys from Claude Code or another agent's pane could interfere with what people type to the agent. In agent panes, auto-advance covers page turning; everywhere else, Crumbs' own pane keys and the `crumbs next` and `crumbs back` commands do.

\- \*\*`crumbs next` and `crumbs back` work in every shell, not just bash.\*\* They're regular npm commands, so Git Bash, PowerShell, Command Prompt and WSL can all run them. Only the optional shortcut keys are bash and zsh at first; PowerShell can get them later through `Set-PSReadLineKeyHandler`, with the other PowerShell support in layer 15.

\- \*\*Testers don't need Rex, and default terminals get tested too.\*\* The core works in any terminal, so Mac and Linux testers can come from existing communities. Built-in terminals (Windows Terminal, Mac Terminal, GNOME Terminal, Konsole) matter as much as the fancier ones, since many people never install anything else.

\- \*\*Terminals without 24-bit color get the closest of 256 colors.\*\* Mac's built-in Terminal only gained 24-bit color in macOS Tahoe (26), so older Macs need this fallback. Phosphor white survives it well, since the 256-color set includes a long ramp of grays; yellows shift slightly.

\- \*\*Testers get thanked in several ways: a thank-you list on GitHub, a "Tested by" list in the `?` menu's About screen, a shoutout at launch, a real say in what gets built, and returning the favor on their projects.\*\* People help for fun and goodwill, so the thanks should be generous and cost them nothing.

\- \*\*A tester's name is never shared anywhere without their clear permission, asked for each place separately.\*\* Being named can feel like putting their name on the product, and they have no control over whether it goes well. So permission is asked in the tester guide itself (where it's OK, and whether to use their name, a handle or "anonymous tester"), no answer means no, they can change their mind or be removed at any time, and the wording says "helped test", never that they vouch for Crumbs. Ask again before a launch shoutout, even if they agreed to a list earlier.

\- \*\*DECISIONS.md goes in the public repo.\*\* It's the clearest proof of how Crumbs is designed, the README already lists it, and open roadmaps are normal in open source. The MIT license already allows copying, so sharing the plan costs little. Check it for personal paths, usernames and anything sensitive before every commit.

\- \*\*It's called a decision log, not ADRs.\*\* ADRs (architecture decision records) are a specific format, with one file per decision and sections for context and consequences. This is one line per decision, so "decision log" is the accurate name.

\- \*\*The tiny text duck becomes the look of the Classic ASCII art style, which is opt-in only.\*\* It's the first duck anyone saw (the hello script and the first posts), and some people will prefer it. Half-block pixel art stays both the default art style and the fallback, and phosphor white stays the default duck type. Classic ASCII is only ever chosen in the config. Each of its poses (blink, eating, waddle) gets drawn by hand in text, in layer 14 with the other art styles.

\## 2026-11-28

&#x20;

\- \*\*Crumbs speaks one way, like classic rubber ducking.\*\* It prompts the thought and never takes typed replies. Developers already have AI tools for answers, a half-working conversation without AI would be worse than none, and nothing typed means nothing to protect. Replaces "you talk to it directly in its pane". Keys or commands to steer it may come later.

\- \*\*No local AI.\*\* Local models are large installs people would have to agree to. Optional AI replies through Claude Code are decided later in the roadmap.

\- \*\*The line bank is the main source of everything Crumbs says.\*\* Community line packs are welcome and would help, but a small project can't count on a community, so Crumbs has to succeed without them.

\- \*\*Coverage comes before line count, but aim for both.\*\* Every situation needs something that fits, and enough lines that repeats are rare. Situations, sizes and the audit plan live in line-bank.md.

\- \*\*The three modes stay as the starter set.\*\* They cover three needs: help me think (Socratic), keep me going (Cheerleader) and make it less painful (Dry and sarcastic). Each new mode adds about 500 lines, so one or two more may come later, rarely.

\- \*\*Cheerleader and Dry and sarcastic still ask questions, and sarcasm targets the situation, never the person.\*\* Otherwise they stop being rubber ducks, and someone having a bad day could feel mocked.

\- \*\*Command names are opt-in, and only from a list of known tools.\*\* Anything not on the list (including the second word, like `install`) is treated as "other", so a pasted password, API key or other secret can never be recorded as a command name. Nothing after the name is ever seen, and nothing is saved. Replaces "logging full commands is opt-in".

\- \*\*The events file is a mailbox, not a diary.\*\* Crumbs removes each note once it has read it, and clears leftover notes when it starts, so the file never builds into a history of what someone did.

\- \*\*Only a streak is kept for milestones: the current streak and the last active date, with no details.\*\* It keeps counting even with celebrations off, since it takes almost no space. Turning celebrations on celebrates only what happens from then on, never past streaks. Other milestones are to be discussed.

\- \*\*Resetting the streak shows a warning that's hard to miss.\*\* Losing a long streak by accident would feel bad.

\- \*\*Flags and fallback counts are removed after a report is sent or after 30 days, and a clear command removes them any time.\*\* They exist only to improve the line bank, so they shouldn't pile up.

\- \*\*The privacy promise covers only what Crumbs keeps, plus a short reminder that terminals and shells keep their own history.\*\* Crumbs can't control other tools, but many people don't realize their shell saves every command.

\- \*\*The docs say "removes", not "erases".\*\* Deleting a file doesn't wipe it from the disk, so the docs say only what's true.

\- \*\*No-network rule: Crumbs never connects to the internet on its own; anything that sends data out is something the person chooses to do themselves.\*\* Privacy comes first, and it keeps Crumbs free with no server to pay for or secure.

\- \*\*Never build a secret key into the package.\*\* Anyone could pull it out and use it to spam or tamper with the repo.

\- \*\*Every privacy claim is tested before it's published, with automated tests in a standard, free test runner (to be chosen).\*\* Privacy promises have to be true, and tests keep them true as the code changes.

\- \*\*Reports, if built, go to public GitHub issues, not a private form.\*\* A form would be more private from the public, but issues make the project more active, and the report holds only counts and line numbers that are safe to be public. The approval screen says plainly that issues are public.

\- \*\*One GitHub issue per roadmap layer, closed by a commit that says "fixes #N".\*\* It's practice for how teams work, and it keeps the plan visible.

&#x20;

