# lava-text

Text with a slowly moving colour gradient. Plain CSS, plus a tiny React component. No build step, no dependencies.

## React

```bash
npm install github:sudoShiba/lava-text#v1.0.0
```

```tsx
import { LavaText } from "@sudoshiba/lava-text"
import "@sudoshiba/lava-text/lava-text.css"

<LavaText as="h1">Roberto's Tools</LavaText>
<LavaText colors={["#f97316", "#ec4899", "#8b5cf6"]} duration={3}>Custom colours</LavaText>
```

Props: `as` (default `span`), `colors`, `duration` (seconds, default 5), plus any normal element props. The first colour is repeated at the end so the loop has no seam.

## Plain HTML

Copy `lava-text.css` (or link it) and add the class:

```html
<h1 class="lava-text">SongShare</h1>
<h1 class="lava-text" style="--lava-duration: 2s; --lava-colors: #1db954, #ff5500, #1db954">Fast</h1>
```

## Notes

- `prefers-reduced-motion` stops the animation.
- The keyframes are called `lava-text-shift`, so they don't clash with an existing `lavaLamp` animation.

## License

MIT
