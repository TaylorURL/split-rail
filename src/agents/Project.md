# Split Rail

The "Built by TaylorURL" footer bar, as a React component that every TaylorURL site installs.

## Using it on a site

- Sites install it pinned to a tag: `npm install github:TaylorURL/split-rail#v<version>`. Move a site's pin only on purpose; a site picks up a new bar only then.
- Render it inside the footer element, not after it. It takes its colors from its parent, and outside the footer that parent is the page background.
- Props: `version` is the build version to show (the bar shows none without it); `year` overrides the year and is rarely needed. The `--tu-accent` CSS variable sets the link hover color.

## Rules for the code

- Keep it one file, `src/index.js`, written with `createElement`, not JSX, so it runs untranspiled in Vite, Create React App and Next.js. The only peer dependency is React 17 or later.
- Set no background and no text color. Mix every tone from the parent's `currentColor` with `color-mix()`, so the same bar works under a white footer and a near-black one.
- The stylesheet is a `<style>` element rendered with the bar and scoped to `[data-taylorurl-bar]`. Add no CSS import.
- Under `pointer: coarse`, each link grows to a 44 px square with padding, given back as negative margin, so only the tappable area changes. The bar goes from 40 to 45 px.
- Read the year in `America/Chicago`, not the machine's zone. A build running in UTC would print next year in the last hours of December.
- Never drop `[data-taylorurl-bar]`, `[data-tu-right]` or the one taylorurl.com link. TaylorURL site checks find the bar by them, so dropping one makes every site report the bar missing. `npm test` asserts each by name.
- `src/__tests__/` and `src/agents/` are left out of the package by `files` in package.json; keep them out.

## Commands

```bash
npm install
npm test
npm run lint
npm run format:check
```

## Releasing

A merge to `main` reaches no site until there is a new tag. To give sites a new bar, change `version` in package.json in the same pull request. After the squash merge, tag the merge commit and push the tag:

```bash
git fetch origin
git tag v<version> origin/main
git push origin v<version>
```

Then move each site's pin to the new tag.
