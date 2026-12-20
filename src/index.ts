/** Use internal dimensions in centimetres. These shapes assume vertical sides. */
export type Pan =
  | { readonly kind: 'round', readonly diameter: number }
  | { readonly kind: 'square', readonly side: number }
  | { readonly kind: 'rectangle' | 'sheet', readonly length: number, readonly width: number }

function positive(value: number, label: string): number {
  if (!Number.isFinite(value) || value <= 0) {
    throw new RangeError(`${label} must be a positive finite number`)
  }
  return value
}

/** Area of the flat base in cm². */
export function area(pan: Pan): number {
  let result: number
  switch (pan.kind) {
    case 'round':
      result = Math.PI * (positive(pan.diameter, 'diameter') / 2) ** 2
      break
    case 'square':
      result = positive(pan.side, 'side') ** 2
      break
    case 'rectangle':
    case 'sheet':
      result = positive(pan.length, 'length') * positive(pan.width, 'width')
      break
    default:
      throw new TypeError('Unknown pan kind')
  }
  return positive(result, 'area')
}

/** Multiply ingredients by this ratio to preserve the original depth. */
export function areaFactor(recipe: Pan, target: Pan): number {
  return positive(area(target) / area(recipe), 'area factor')
}

/** With the original amount of batter, 1.25 means 25% deeper. */
export function relativeHeight(recipe: Pan, target: Pan): number {
  return areaFactor(target, recipe)
}

/** Use measured capacities for sloping sides or a central tube. */
export function volumeFactor(recipeMl: number, targetMl: number): number {
  const ratio = positive(targetMl, 'target ml') / positive(recipeMl, 'recipe ml')
  return positive(ratio, 'volume factor')
}

export type EggSuggestion = {
  exact: number
  nearestWhole: number
  beatenGrams: number
}

/** Shell-free mass defaults to 50 g per egg. For small batches prefer weighing. */
export function scaleEggs(count: number, factor: number, gramsPerEgg = 50): EggSuggestion {
  if (!Number.isFinite(count) || count < 0) {
    throw new RangeError('egg count must be finite and non-negative')
  }
  const exact = count * positive(factor, 'factor')
  const grams = exact * positive(gramsPerEgg, 'grams per egg')
  if (grams > Number.MAX_SAFE_INTEGER || exact > Number.MAX_SAFE_INTEGER) {
    throw new RangeError('egg quantity exceeds safe rounding range')
  }
  return { exact, nearestWhole: Math.round(exact), beatenGrams: Math.round(grams) }
}

/** For labels only. Keep the original number for subsequent calculations. */
export function formatGerman(value: number, digits = 2): string {
  if (!Number.isFinite(value)) throw new RangeError('value must be finite')
  if (!Number.isInteger(digits) || digits < 0 || digits > 20) {
    throw new RangeError('digits must be an integer from 0 to 20')
  }
  return new Intl.NumberFormat('de-DE', {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  }).format(value)
}
