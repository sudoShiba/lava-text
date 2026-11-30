import { createElement } from "react"

const DEFAULT_DURATION = 5

/**
 * Text with a moving colour gradient.
 * Import the stylesheet once: `import "@sudoshiba/lava-text/lava-text.css"`
 */
export function LavaText({
  as: Tag = "span",
  colors,
  duration = DEFAULT_DURATION,
  paused = false,
  hover = false,
  className,
  style,
  children,
  ...rest
}) {
  const palette = (colors ?? []).filter((c) => typeof c === "string" && c.trim() !== "")
  // repeat the first colour at the end so the loop has no visible seam;
  // with no colours the CSS falls back to the plain text colour
  const stops = palette.length > 0 ? [...palette, palette[0]].join(", ") : undefined
  const seconds = Number.isFinite(duration) && duration > 0 ? duration : DEFAULT_DURATION

  return createElement(
    Tag,
    {
      ...rest,
      className: [hover ? "lava-text-hover" : "lava-text", className].filter(Boolean).join(" "),
      "data-paused": paused ? "" : undefined,
      style: {
        "--lava-colors": stops,
        "--lava-duration": `${seconds}s`,
        ...style,
      },
    },
    children,
  )
}
