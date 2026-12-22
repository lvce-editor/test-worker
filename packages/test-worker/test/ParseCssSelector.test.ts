import { expect, test } from '@jest/globals'
import { CssParsingError } from '../src/parts/CssParsingError/CssParsingError.ts'
import { parseCssSelector } from '../src/parts/ParseCssSelector/ParseCssSelector.ts'

test('parseCssSelector: parses text selector', () => {
  expect(parseCssSelector('text=Save')).toStrictEqual([
    {
      text: 'Save',
      type: 2,
    },
  ])
})

test('parseCssSelector: parses css selector by class', () => {
  expect(parseCssSelector('.button')).toStrictEqual([
    {
      selector: '.button',
      type: 1,
    },
  ])
})

test('parseCssSelector: parses css selector by html element', () => {
  expect(parseCssSelector('button')).toStrictEqual([
    {
      selector: 'button',
      type: 1,
    },
  ])
})

test('parseCssSelector: parses chained css selector', () => {
  expect(parseCssSelector('button:nth-of-type(3) span')).toStrictEqual([
    {
      selector: 'button:nth-of-type(3) span',
      type: 1,
    },
  ])
})

test('parseCssSelector: parses attribute selector', () => {
  expect(parseCssSelector('[aria-label="Save"]')).toStrictEqual([
    {
      selector: '[aria-label="Save"]',
      type: 1,
    },
  ])
})

test('parseCssSelector: parses pseudo selector', () => {
  expect(parseCssSelector(':root')).toStrictEqual([
    {
      selector: ':root',
      type: 1,
    },
  ])
})

test('parseCssSelector: parses css selector with text filter', () => {
  expect(parseCssSelector('.button text=Save')).toStrictEqual([
    {
      selector: '.button',
      type: 1,
    },
    {
      text: 'Save',
      type: 2,
    },
  ])
})

test('parseCssSelector: throws for non-string selector', () => {
  expect(() => parseCssSelector(42 as unknown as Parameters<typeof parseCssSelector>[0])).toThrow(new TypeError('selector must be of type string'))
})

test('parseCssSelector: throws for unsupported selector', () => {
  expect(() => parseCssSelector('buttonish')).toThrow(new CssParsingError('unsupported selector: buttonish'))
})

test('parseCssSelector: throws for unsupported css selector before text filter', () => {
  expect(() => parseCssSelector('123 text=Save')).toThrow(new CssParsingError('unsupported selector: 123 text=Save'))
})

test('parseCssSelector: throws for empty selector', () => {
  expect(() => parseCssSelector('')).toThrow(new CssParsingError('unsupported selector: '))
})

test('parseCssSelector: serializes compact numeric tags', () => {
  const parsed = parseCssSelector('.button text=Save')
  expect(JSON.stringify(parsed)).toBe('[{"selector":".button","type":1},{"text":"Save","type":2}]')
  expect(JSON.stringify(parsed).length).toBeLessThan(
    JSON.stringify([
      { selector: '.button', type: 'css' },
      { text: 'Save', type: 'text' },
    ]).length,
  )
})
