# ADR-0008: The agents are shown as Replays in the real app interface

## Status
Accepted. Replaces two points of ADR-0006: the working agent demo that opens the home, and the rule against showing client interfaces.

## Context
The two demos could be used, but looked like neither product. The Baumfit demo was a panel of this site's own design with five things competing for attention. The Ondojo demo showed no agent at all. App name and purpose were in the small print. A potential client could not tell what the apps are for or what the agent does in them.

## Decision
- The home and the AI landing pages show **Replays**: prompt, thinking, actions, in the interface of Baumfit and Ondojo. They cannot be used.
- Each starts with the app's name and purpose.
- The windows are built in HTML and CSS from the apps' own components and values, not recorded.
- Client interfaces and Ondojo's logo may be shown. Customer names, real records and internals still may not.

## Considered options
- *Screenshots:* rejected, they show the result and not the agent working.
- *Video:* rejected, one file per language, theme and width, unreadable at 360 px, and heavy in the Hero.
- *Keep the demos and restyle them:* rejected, visitors should not have to work to see the value.

## Consequences
- The windows do not follow changes in the apps by themselves. When Baumfit's agent or Ondojo's editor changes visibly, the Replay needs a look.
- Baumfit exists in German only. The English Replay is a translation and says so.
