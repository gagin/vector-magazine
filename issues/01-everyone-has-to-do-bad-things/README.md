# Everyone Has to Do Bad Things

An eight-part, screen-native Vector magazine vignette about the bad equilibria that arise in ordinary competition. The current public edition is live at <https://everyone-does-bad-things.edgerre.chatgpt.site/>.

## Editorial idea

The issue begins with loud video thumbnails and follows the same competitive pressure through tax display, conversion popups, psychological pricing, political campaigning, and the conditions that make honesty possible. Its claim is structural rather than moral: when a worse tactic wins comparison, choosing restraint can become costly for everyone else.

## Experience logic

- The reader moves through eight authored slides, rather than a feed.
- The issue map lets readers revisit a seen section or jump ahead.
- Arrow keys, touch/pointer swipes, and the continuation control all move through the sequence.
- The final slide offers a deliberate return to the beginning.
- The illustration and its compact map icon are paired only where production uses them.

## Kept production media

`public/` contains the eight slide illustrations, seven map icons, the social card, and the PNG favicon. It deliberately excludes unused source variants and starter artwork.

## Run locally

```sh
npm install
npm run dev
```

`npm run build` produces the deployable site build. The existing `.openai/hosting.json` preserves the Sites project association.
