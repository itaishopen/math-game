/**
 * Lightweight exact-rational helpers so the game can work with fractions
 * (e.g. 1/2, 3/4) without floating-point rounding errors.
 *
 * A fraction is a plain object: { __frac: true, n, d } where the value is
 * always stored reduced and with a positive denominator.
 */

function gcd(a, b) {
  a = Math.abs(a)
  b = Math.abs(b)
  while (b) {
    ;[a, b] = [b, a % b]
  }
  return a || 1
}

/** Builds a reduced fraction from a numerator/denominator pair. */
export function makeFraction(n, d = 1) {
  if (d === 0) d = 1
  if (d < 0) {
    n = -n
    d = -d
  }
  const g = gcd(n, d)
  return { __frac: true, n: n / g, d: d / g }
}

export function isFraction(v) {
  return v != null && typeof v === 'object' && v.__frac === true
}

/** Coerces a number or fraction into a fraction. */
export function toFraction(v) {
  if (isFraction(v)) return v
  return makeFraction(Number(v), 1)
}

export function fAdd(a, b) {
  a = toFraction(a)
  b = toFraction(b)
  return makeFraction(a.n * b.d + b.n * a.d, a.d * b.d)
}

export function fSub(a, b) {
  a = toFraction(a)
  b = toFraction(b)
  return makeFraction(a.n * b.d - b.n * a.d, a.d * b.d)
}

export function fMul(a, b) {
  a = toFraction(a)
  b = toFraction(b)
  return makeFraction(a.n * b.n, a.d * b.d)
}

export function fDiv(a, b) {
  a = toFraction(a)
  b = toFraction(b)
  return makeFraction(a.n * b.d, a.d * b.n)
}

export function fEquals(a, b) {
  a = toFraction(a)
  b = toFraction(b)
  return a.n === b.n && a.d === b.d
}

export function fToNumber(v) {
  v = toFraction(v)
  return v.n / v.d
}

/** Formats a value as "3", "1/2" or "-1/2". */
export function fFormat(v) {
  v = toFraction(v)
  if (v.d === 1) return String(v.n)
  return `${v.n}/${v.d}`
}
