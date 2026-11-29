import { createElement } from "react"

export const DEFAULT_COLORS = ["#1db954", "#ff5500", "#ff0000", "#fa243c"]

/**
 * Text with a moving colour gradient. Import the stylesheet once:
 *   import "@sudoshiba/lava-text/lava-text.css"
 */
export function LavaText({
  as: Tag = "span",
  colors = DEFAULT_COLORS,
  duration = 5,
  className,
  style,
  children,
  ...rest
}) {
  // repeat the first colour at the end so the loop has no visible seam
  const stops = colors.length > 0 ? [...colors, colors[0]] : DEFAULT_COLORS

  return createElement(
    Tag,
    {
      ...rest,
      className: className ? `lava-text ${className}` : "lava-text",
      style: {
        "--lava-colors": stops.join(", "),
        "--lava-duration": `${duration}s`,
        ...style,
      },
    },
    children,
  )
}
