import { expect, test } from '@jest/globals'
import { findClosingParenthesis } from '../src/parts/TryAutoFixFindClosingParenthesis/TryAutoFixFindClosingParenthesis.ts'

test.each([
  { name: 'findClosingParenthesis ignores closing parentheses inside strings', value2: "shouldHavePayload({ text: 'value ) still open' })" },
  {
    name: 'findClosingParenthesis ignores closing parentheses inside comments',
    value2: `shouldHavePayload({
  // ) comment only
  value: true,
})`,
  },
  {
    name: 'findClosingParenthesis ignores closing parentheses inside block comments',
    value2: `shouldHavePayload({
  /* ) comment only */
  value: true,
})`,
  },
] as const)('$name', ({ value2 }) => {
  const value = value2
  const startIndex = value.indexOf('(') + 1

  const closingParenthesisIndex = findClosingParenthesis(value, startIndex)

  expect(closingParenthesisIndex).toBe(value.length - 1)
})

test('findClosingParenthesis handles nested parentheses', () => {
  const value = 'shouldHavePayload(call(() => true))'
  const startIndex = value.indexOf('(') + 1

  const closingParenthesisIndex = findClosingParenthesis(value, startIndex)

  expect(closingParenthesisIndex).toBe(value.length - 1)
})

test('findClosingParenthesis returns minus one when no closing parenthesis exists', () => {
  const value = 'shouldHavePayload(call(() => true)'
  const startIndex = value.indexOf('(') + 1

  const closingParenthesisIndex = findClosingParenthesis(value, startIndex)

  expect(closingParenthesisIndex).toBe(-1)
})

test('findClosingParenthesis ignores escaped string delimiters', () => {
  const value = `shouldHavePayload({ text: 'value \\' ) still open' })`
  const startIndex = value.indexOf('(') + 1

  const closingParenthesisIndex = findClosingParenthesis(value, startIndex)

  expect(closingParenthesisIndex).toBe(value.length - 1)
})

test('findClosingParenthesis treats non-comment slashes as regular characters', () => {
  const value = 'shouldHavePayload(a / b)'
  const startIndex = value.indexOf('(') + 1

  const closingParenthesisIndex = findClosingParenthesis(value, startIndex)

  expect(closingParenthesisIndex).toBe(value.length - 1)
})
