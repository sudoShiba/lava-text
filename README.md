<div align="center">

<img src="https://raw.githubusercontent.com/sudoShiba/lava-text/main/assets/preview.svg" alt="lava-text" width="560">

**Text with a slowly moving colour gradient.**
Pure CSS, plus a tiny optional React component. No build step, no dependencies.

[![npm](https://img.shields.io/npm/v/@sudoshiba/lava-text?color=ec4899)](https://www.npmjs.com/package/@sudoshiba/lava-text)
[![license](https://img.shields.io/npm/l/@sudoshiba/lava-text?color=8b5cf6)](LICENSE)
![types](https://img.shields.io/badge/types-included-f97316)

</div>

## Install

```bash
npm install @sudoshiba/lava-text
```

## Usage

```tsx
import { LavaText } from "@sudoshiba/lava-text"
import "@sudoshiba/lava-text/lava-text.css" // once, e.g. in your root layout

const colors = ["#f97316", "#ec4899", "#8b5cf6"]

export default function Hero() {
  return <LavaText as="h1" colors={colors}>Ship something warm</LavaText>
}
```

### Colours

No palette is built in: you always pass your own. Pass any list of CSS colours. Order matters: the gradient flows through them in sequence, and the first colour is repeated at the end so the loop never jumps.

```tsx
<LavaText colors={["#f97316", "#ec4899", "#8b5cf6"]}>Sunset</LavaText>

<LavaText as="a" href="/about" hover colors={["#f97316", "#ec4899"]}>About</LavaText>

<LavaText colors={["hsl(190 90% 50%)", "oklch(70% 0.2 300)"]} duration={8}>
  Slow and cool
</LavaText>
```

A single colour works too, but you'll want at least two to see movement.

### Props

| Prop        | Type                 | Default          | Description                                           |
| ----------- | -------------------- | ---------------- | ----------------------------------------------------- |
| `colors`    | `readonly string[]`  | required         | Gradient colours, any CSS colour syntax.              |
| `duration`  | `number`             | `5`              | Seconds for one full loop. Must be greater than 0.    |
| `paused`    | `boolean`            | `false`          | Freeze the animation.                                 |
| `hover`     | `boolean`            | `false`          | Only animate on hover or focus (links, buttons).      |
| `as`        | `ElementType`        | `"span"`         | Element or component to render.                       |
| `className` | `string`             |                  | Added next to `lava-text`.                            |
| `style`     | `CSSProperties`      |                  | Merged last, so it can override the CSS variables.    |

Every other prop is passed to the rendered element and typed according to `as`.

## Plain CSS / HTML

No React needed. Link `lava-text.css` and add the class:

```html
<link rel="stylesheet" href="node_modules/@sudoshiba/lava-text/lava-text.css">

<h1 class="lava-text" style="--lava-colors: #f97316, #ec4899, #f97316">Hello</h1>

<h1 class="lava-text"
    style="--lava-duration: 3s; --lava-colors: #f97316, #ec4899, #8b5cf6, #f97316">
  Custom
</h1>
```

| Custom property   | Default                                  | Description                                            |
| ----------------- | ---------------------------------------- | ------------------------------------------------------ |
| `--lava-colors`   | none (text keeps its colour)             | Gradient stops. Repeat the first colour at the end.    |
| `--lava-duration` | `5s`                                     | Time for one full loop.                                |

Add `lava-text--paused` to freeze the animation.

Want the effect only on hover or keyboard focus (links, buttons)? Use `lava-text-hover` instead of `lava-text`:

```html
<a class="lava-text-hover" href="/about">About</a>
```

In React that is the `hover` prop.

Adding a transition (a scale on hover, say)? List the properties, e.g. `transition: transform 0.3s`, not `transition: all`. With `all`, the text colour fades back in from transparent when the hover ends, so the text goes dark for a moment.

From a CDN, no install needed:

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@sudoshiba/lava-text@1/lava-text.css">
```

## Accessibility

- The animation stops for users with `prefers-reduced-motion: reduce`.
- Text stays real text: selectable, searchable and readable by screen readers.
- Check contrast for every colour in your palette against your background.

## Notes

- Uses `background-clip: text`, supported in all current browsers.
- Keyframes are named `lava-text-shift`, so they won't clash with other animations.
- Works in server components: the component has no hooks or client state.

## Releasing

Published from GitHub Actions with [npm trusted publishing](https://docs.npmjs.com/trusted-publishers): no npm token is stored anywhere, and every release gets a provenance statement on npm. The trusted publisher is set on npmjs.com (package settings → Trusted Publisher → GitHub Actions, workflow `publish.yml`).

1. Bump `version` in `package.json` and commit.
2. `git tag vX.Y.Z && git push --follow-tags`

The workflow (`.github/workflows/publish.yml`) checks that the tag matches `package.json`, runs `npm test` and publishes. It can also be run by hand from the Actions tab to publish the current version.

## License

[MIT](LICENSE)
