const fs = require('node:fs')
const path = require('node:path')
const assert = require('node:assert/strict')
const vm = require('node:vm')
function* pages(folder) {
  for (const f of fs.readdirSync(folder, { withFileTypes: true })) {
    const p = path.join(folder, f.name)
    if (f.isDirectory() && !f.name.startsWith('.')) yield* pages(p)
    else if (f.isFile() && f.name.endsWith('.html')) yield p
  }
}
let count = 0
for (const file of pages(__dirname)) {
  const source = fs.readFileSync(file, 'utf8')
  for (const tag of source.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)) {
    if (/application\/json|text\/plain|text\/template/.test(tag[1])) continue
    new vm.Script(tag[2], {filename: path.relative(__dirname, file)})
  }
  assert(!/drive\.google\.com|file:\/\/\/|data:image\/(?:jpe?g|gif|png|webp);base64,[a-z0-9+/]{25}/i.test(source), file)
  count++
}
const picker = fs.readFileSync(path.join(__dirname, 'Portfolio-Embeds-V21.html'), 'utf8')
const cards = JSON.parse(picker.match(/const cards=(\[.*?\])\r?\nconst q=/)[1])
assert.equal(cards.length, 5)
for (const [i, card] of cards.entries()) {
  const file = card.filename.replace('-V21.txt', '.html')
  assert.equal(card.code, fs.readFileSync(path.join(__dirname, 'embeds', file), 'utf8'), file)
  if (i < 3) assert.match(card.code, /x="71" y="91" width="85" height="68"/)
}
assert.match(cards[3].code, /id="directionPlot"/)
assert.match(cards[3].code, /id="pullDown"/)
const plan = cards[0].code.match(/<svg id="plan"[\s\S]*?<\/svg>/)[0]
assert.equal(plan.match(/href="#tier1"/g).length, 4)
assert.equal(plan.match(/href="#tier0"/g).length, 5)
assert.match(plan, /class="hidden-case"[^>]*stroke-dasharray/)
assert.doesNotMatch(plan, /#ff992d|#f5534e|#978478/)
assert.doesNotMatch(cards[0].code, /class="point"|☛|M-228 38H148|M3 217H605/)
assert.match(plan, /class="hidden-case"[^>]+><rect x="-17" y="96" width="30" height="42" rx="3.2"\/><\/g>/)
console.log(count + ' HTML files checked. All five V21 embeds match the picker.')

