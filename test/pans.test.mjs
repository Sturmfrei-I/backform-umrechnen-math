import assert from 'node:assert/strict'
import test from 'node:test'
import { area, areaFactor, formatGerman, relativeHeight, scaleEggs, volumeFactor } from '../src/index.ts'

const round = diameter => ({ kind: 'round', diameter })
const base = round(26)
const sheet = { kind: 'sheet', length: 30, width: 40 }
const loaf = { kind: 'rectangle', length: 25, width: 11 }
const square = { kind: 'square', side: 20 }

test('round dimensions are diameters', () => assert.equal(area(base), 169 * Math.PI))
test('a square is a special rectangle', () => {
  assert.equal(area(square), 400)
  assert.equal(area(square), area({ ...loaf, length: 20, width: 20 }))
})
test('sheet dimensions are interchangeable', () => {
  assert.equal(area(sheet), 1200)
  assert.equal(area({ ...sheet, length: 40, width: 30 }), 1200)
})

for (const [target, factor, percent] of [
  [round(18), '0,48', 209], [round(20), '0,59', 169],
  [round(22), '0,72', 140], [round(24), '0,85', 117],
  [round(28), '1,16', 86], [square, '0,75', 133],
  [loaf, '0,52', 193], [sheet, '2,26', 44],
]) {
  test(`26 cm to ${JSON.stringify(target)} gives ×${factor} and ${percent}% depth`, () => {
    const f = areaFactor(base, target)
    assert.equal(formatGerman(f), factor)
    assert.equal(Math.round(100 * relativeHeight(base, target)), percent)
    assert.ok(Math.abs(f * relativeHeight(base, target) - 1) < 1e-12)
  })
}

test('identical pans need no change', () => assert.equal(areaFactor(base, base), 1))
test('hold precision until scaling the ingredients', () => {
  const f = areaFactor(base, round(20))
  assert.deepEqual([250, 150, 125].map(g => Math.round(g * f)), [148, 89, 74])
})
test('capacities use target divided by recipe', () => {
  assert.equal(volumeFactor(2100, 1600), 16 / 21)
  assert.equal(volumeFactor(1600, 2400), 1.5)
})
test('egg advice gives both an estimate and a weighing option', () => {
  const eggs = scaleEggs(3, areaFactor(base, round(20)))
  assert.equal(eggs.nearestWhole, 2)
  assert.equal(eggs.beatenGrams, 89)
  assert.ok(Math.abs(eggs.exact - 300 / 169) < 1e-12)
})
test('small fractions still have a weight when rounded to zero eggs', () => {
  assert.deepEqual(scaleEggs(1, 0.25, 60), { exact: 0.25, nearestWhole: 0, beatenGrams: 15 })
})
test('egg-free recipes stay egg-free', () => assert.equal(scaleEggs(0, 1.5).beatenGrams, 0))
test('German grouping and precision', () => {
  assert.equal(formatGerman(1234.5), '1.234,50')
  assert.equal(formatGerman(1.55, 1), '1,6')
  assert.equal(formatGerman(169, 0), '169')
})
test('reject invalid dimensions and capacities on either side', () => {
  for (const value of [0, -1, Number.NaN, Infinity, '20']) {
    for (const pan of [round(value), { ...square, side: value }, { ...sheet, width: value }, { ...loaf, length: value }]) {
      assert.throws(() => area(pan), RangeError)
    }
    assert.throws(() => volumeFactor(value, 1000), RangeError)
    assert.throws(() => volumeFactor(1000, value), RangeError)
  }
})
test('unknown shapes never silently become rectangles', () => {
  assert.throws(() => area({ kind: 'ring' }), TypeError)
})
test('reject invalid egg measurements', () => {
  for (const args of [[-1, 1], [NaN, 1], [3, 0], [1, -1], [2, 1, 0], [1, 2, Infinity]]) {
    assert.throws(() => scaleEggs(...args), RangeError)
  }
})
test('reject invalid labels and fractional digit counts', () => {
  assert.throws(() => formatGerman(Infinity), RangeError)
  for (const digits of [-1, 1.5, 21]) assert.throws(() => formatGerman(1, digits), RangeError)
})
test('overflow and underflow cannot produce unusable area or volume ratios', () => {
  assert.throws(() => area(round(Number.MAX_VALUE)), RangeError)
  assert.throws(() => area(round(Number.MIN_VALUE)), RangeError)
  assert.throws(() => volumeFactor(Number.MIN_VALUE, 2), RangeError)
  assert.throws(() => scaleEggs(2, Number.MAX_VALUE), RangeError)
})
