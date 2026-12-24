// The README supplies data only. These small models run locally, without dependencies.
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'

function parse(input, pattern) {
  const match = pattern.exec(input)
  assert.ok(match, 'Check the input format: ' + input)
  return match.slice(1)
}

function minutes(time) {
  const [h, m] = time.split(':').map(Number)
  assert.ok(h < 24 && m < 60, 'Invalid clock time')
  return h * 60 + m
}

const models = {
  Orbit(input) {
    const [inner, outer, rpm] = parse(input, /^(\d+) mm inner, (\d+) mm outer, (\d+) rpm$/).map(Number)
    assert.ok(inner > 0 && outer > inner, 'Invalid contact radii')
    // No slip, stationary outer ring. The ball center has half the inner surface speed.
    return Number((rpm * inner / (inner + outer)).toFixed(3)) + ' rpm'
  },

  Payments(input) {
    const [due, first, second] = parse(input, /^(\d+) MXN due, (\d+) then (\d+)$/).map(Number)
    let counted = 0
    let pending = 0
    for (const payment of [first, second]) {
      if (counted + payment <= due) counted += payment
      else pending += payment
    }
    return counted + ' counted, ' + pending + ' pending'
  },

  Studio(input) {
    const [a, b, c, d] = parse(input, /^(\d\d:\d\d)[–-](\d\d:\d\d) and (\d\d:\d\d)[–-](\d\d:\d\d)$/).map(minutes)
    assert.ok(a < b && c < d, 'Sessions must start and end on the same day in order')
    return Math.max(0, Math.min(b, d) - Math.max(a, c)) + ' min overlap'
  },

  Transfer(input) {
    // Only the profile status check, assuming the other transfer requirements hold.
    const statuses = parse(input, /^Owner (active|restricted), recipient (active|restricted)$/)
    return statuses.every(status => status === 'active') ? 'Eligible' : 'Blocked'
  },

  Forum(input) {
    const [session, group, access] = parse(input, /^(Valid|Expired) session, (public|private) group, (no access|access granted)$/)
    return session === 'Valid' && (group === 'public' || access === 'access granted') ? 'Allowed' : 'Denied'
  },

  Loyalty(input) {
    const [stamps, event, goal] = parse(input, /^(\d+) stamps, (paid visit|cancellation|no-show), goal (\d+)$/)
    assert.ok(+goal > 0 && +stamps <= +goal, 'Check stamp count and goal')
    const total = +stamps + Number(event === 'paid visit')
    return total >= +goal ? 'Reward ready' : total + ' stamps'
  },
}

const markdown = readFileSync(new URL('./README.md', import.meta.url), 'utf8')
const heading = '| Case | Input | Expected |'
const lines = markdown.split(/\r?\n/)
const start = lines.indexOf(heading)
assert.ok(start >= 0, 'Missing examples table in README.md')
assert.equal(lines[start + 1], '| --- | --- | --- |')
const seen = new Set()
for (const row of lines.slice(start + 2)) {
  if (!row.startsWith('|')) break
  const cells = row.split('|').slice(1, -1).map(cell => cell.trim())
  assert.equal(cells.length, 3, 'Each example needs exactly three columns')
  const [name, input, expected] = cells
  assert.ok(Object.hasOwn(models, name) && !seen.has(name), 'Unknown or repeated case: ' + name)
  seen.add(name)
  test(name + ' / ' + input, () => assert.equal(models[name](input), expected))
}
assert.equal(seen.size, Object.keys(models).length, 'One or more README examples are missing')
