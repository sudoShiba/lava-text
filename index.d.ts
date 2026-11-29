import type { ComponentPropsWithoutRef, ElementType, ReactElement } from "react"

export const DEFAULT_COLORS: string[]

export type LavaTextProps<T extends ElementType = "span"> = {
  /** Element or component to render. Default: "span" */
  as?: T
  /** Gradient colours. The first one is repeated at the end for a seamless loop. */
  colors?: string[]
  /** Seconds for one full loop. Default: 5 */
  duration?: number
} & Omit<ComponentPropsWithoutRef<T>, "as" | "colors" | "duration">

export function LavaText<T extends ElementType = "span">(props: LavaTextProps<T>): ReactElement
