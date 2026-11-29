import assert from "node:assert/strict"

import { createElement } from "react"
import { renderToStaticMarkup } from "react-dom/server"

import { DEFAULT_COLORS, LavaText } from "./index.js"

const render = (props, text = "hi") => renderToStaticMarkup(createElement(LavaText, props, text))

// defaults: span, class, loop closed with the first colour
const base = render({})
assert.match(base, /^<span /)
assert.match(base, /class="lava-text"/)
assert.ok(base.includes(`--lava-colors:${[...DEFAULT_COLORS, DEFAULT_COLORS[0]].join(", ")}`))
assert.ok(base.includes("--lava-duration:5s"))

// as, className, duration, custom colours, passthrough props
const custom = render({ as: "h1", className: "big", duration: 2, colors: ["#fff", "#000"], id: "x" })
assert.match(custom, /^<h1 /)
assert.match(custom, /class="lava-text big"/)
assert.match(custom, /id="x"/)
assert.ok(custom.includes("--lava-colors:#fff, #000, #fff"))
assert.ok(custom.includes("--lava-duration:2s"))

// caller style wins over the defaults
assert.ok(render({ style: { "--lava-duration": "9s" } }).includes("--lava-duration:9s"))

// empty colour list falls back to the defaults instead of an invalid gradient
assert.ok(render({ colors: [] }).includes(DEFAULT_COLORS[0]))

console.log("ok")
