import type { ComponentPropsWithoutRef, ElementType, ReactElement } from "react"

export type LavaTextOwnProps<T extends ElementType = "span"> = {
  /** Element or component to render. @default "span" */
  as?: T
  /**
   * Gradient colours, in order. Any CSS colour works (hex, rgb(), hsl(), oklch(), names).
   * The first colour is repeated at the end so the loop has no seam.
   * With no usable colours the text renders in its normal colour.
   */
  colors: readonly string[]
  /** Seconds for one full loop. Must be greater than 0. @default 5 */
  duration?: number
  /** Freeze the animation. @default false */
  paused?: boolean
  /** Only animate while hovered or focused (links, buttons). @default false */
  hover?: boolean
}

export type LavaTextProps<T extends ElementType = "span"> = LavaTextOwnProps<T> &
  Omit<ComponentPropsWithoutRef<T>, keyof LavaTextOwnProps>

export function LavaText<T extends ElementType = "span">(props: LavaTextProps<T>): ReactElement
