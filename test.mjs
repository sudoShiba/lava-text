import assert from "node:assert/strict"

import { createElement } from "react"
import { renderToStaticMarkup } from "react-dom/server"

import { LavaText } from "./index.js"

const render = (props, text = "hi") => renderToStaticMarkup(createElement(LavaText, props, text))

// defaults: span, class, loop closed with the first colour, nothing hardcoded
const base = render({ colors: ["#111", "#222"] })
assert.match(base, /^<span /)
assert.match(base, /class="lava-text"/)
assert.ok(base.includes("--lava-colors:#111, #222, #111"))
assert.ok(base.includes("--lava-duration:5s"))
assert.ok(!render({}).includes("--lava-colors"))

// as, className, duration, custom colours, passthrough props
const custom = render({ as: "h1", className: "big", duration: 2, colors: ["#fff", "#000"], id: "x" })
assert.match(custom, /^<h1 /)
assert.match(custom, /class="lava-text big"/)
assert.match(custom, /id="x"/)
assert.ok(custom.includes("--lava-colors:#fff, #000, #fff"))
assert.ok(custom.includes("--lava-duration:2s"))

// caller style wins over the defaults
assert.ok(render({ style: { "--lava-duration": "9s" } }).includes("--lava-duration:9s"))

// empty colour list sets no variable, so CSS falls back to the text colour
assert.ok(!render({ colors: [] }).includes("--lava-colors"))

// blank colours are dropped, bad durations fall back, a single colour still works
assert.ok(render({ colors: ["", "  ", "#abc"] }).includes("--lava-colors:#abc, #abc"))
assert.ok(render({ duration: 0 }).includes("--lava-duration:5s"))
assert.ok(render({ duration: NaN }).includes("--lava-duration:5s"))

// paused flag
assert.ok(render({ paused: true }).includes("data-paused"))
assert.ok(!render({}).includes("data-paused"))

// hover renders the hover-only class
assert.match(render({ hover: true, colors: ["#111"] }), /class="lava-text-hover"/)
assert.ok(!render({ hover: true }).includes('class="lava-text"'))

console.log("ok")
