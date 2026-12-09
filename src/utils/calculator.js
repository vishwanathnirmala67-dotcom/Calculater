// Error messages shown on the display when a calculation is not possible
export const DIVIDE_BY_ZERO_MESSAGE = 'Cannot divide by 0'
export const INVALID_MESSAGE = 'Error'

/**
 * Pure helper that calculates numStr1 (op) numStr2.
 * It does NOT use eval() – a switch statement decides which operation to run.
 *
 * @param {string} numStr1 - first number as text, e.g. "45"
 * @param {string} numStr2 - second number as text, e.g. "5"
 * @param {string} op - one of "+", "-", "*", "/"
 * @returns {string} the result as text, or an error message
 */
export function computeResult(numStr1, numStr2, op) {
  const a = parseFloat(numStr1)
  const b = parseFloat(numStr2)

  // Stop early if either value is not a valid number
  if (Number.isNaN(a) || Number.isNaN(b)) {
    return INVALID_MESSAGE
  }

  let result

  switch (op) {
    case '+':
      result = a + b
      break
    case '-':
      result = a - b
      break
    case '*':
      result = a * b
      break
    case '/':
      if (b === 0) {
        return DIVIDE_BY_ZERO_MESSAGE
      }
      result = a / b
      break
    default:
      return INVALID_MESSAGE
  }

  if (!Number.isFinite(result)) {
    return INVALID_MESSAGE
  }

  // Round to 12 significant digits to hide floating point noise
  // (e.g. 0.1 + 0.2 shows 0.3 instead of 0.30000000000000004)
  return String(parseFloat(result.toPrecision(12)))
}

/**
 * Returns true when a value coming from computeResult is an error message.
 */
export function isErrorResult(value) {
  return value === DIVIDE_BY_ZERO_MESSAGE || value === INVALID_MESSAGE
}
