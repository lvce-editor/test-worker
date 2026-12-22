import { test, expect } from '@jest/globals'
import type { ILocatorCreateOptions } from '../src/parts/ILocatorCreateOptions/ILocatorCreateOptions.ts'
import { createLocator } from '../src/parts/CreateLocator/CreateLocator.ts'

test('create locator with selector only', () => {
  const locator = createLocator('button')

  expect(locator._selector).toBe('button')
  expect(locator._parsed).toStrictEqual([
    {
      selector: 'button',
      type: 1,
    },
  ])
})

test('create locator with selector and hasText option', () => {
  const options: ILocatorCreateOptions = {
    hasText: 'Submit',
  }
  const locator = createLocator('button', options)

  expect(locator._selector).toBe('button')
  expect(locator._parsed).toStrictEqual([
    {
      selector: 'button',
      type: 1,
    },
    {
      text: 'Submit',
      type: 3,
    },
  ])
})

test('create locator with selector and nth option', () => {
  const options: ILocatorCreateOptions = {
    nth: 2,
  }
  const locator = createLocator('button', options)

  expect(locator._selector).toBe('button')
  expect(locator._parsed).toStrictEqual([
    {
      selector: 'button',
      type: 1,
    },
    {
      index: 2,
      type: 4,
    },
  ])
})

test('create locator with all options', () => {
  const options: ILocatorCreateOptions = {
    hasText: 'Submit',
    nth: 1,
  }
  const locator = createLocator('button', options)

  expect(locator._selector).toBe('button')
  expect(locator._parsed).toStrictEqual([
    {
      selector: 'button',
      type: 1,
    },
    {
      text: 'Submit',
      type: 3,
    },
    {
      index: 1,
      type: 4,
    },
  ])
})

test('create locator with empty options object', () => {
  const options: ILocatorCreateOptions = {}
  const locator = createLocator('button', options)

  expect(locator._selector).toBe('button')
  expect(locator._parsed).toStrictEqual([
    {
      selector: 'button',
      type: 1,
    },
  ])
})

test('create locator parses combined css and text selector', () => {
  const locator = createLocator('.button text=Save')

  expect(locator._parsed).toStrictEqual([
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

test('create locator returns instance with expected methods', () => {
  const locator = createLocator('button')

  // eslint-disable-next-line @typescript-eslint/no-deprecated -- Verify backward compatibility of deprecated locator actions.
  expect(typeof locator.click).toBe('function')
  // eslint-disable-next-line @typescript-eslint/no-deprecated -- Verify backward compatibility of deprecated locator actions.
  expect(typeof locator.hover).toBe('function')
  expect(typeof locator.first).toBe('function')
  expect(typeof locator.locator).toBe('function')
  expect(typeof locator.nth).toBe('function')
  // eslint-disable-next-line @typescript-eslint/no-deprecated -- Verify backward compatibility of deprecated locator actions.
  expect(typeof locator.type).toBe('function')
  // eslint-disable-next-line @typescript-eslint/no-deprecated -- Verify backward compatibility of deprecated locator actions.
  expect(typeof locator.dispatchEvent).toBe('function')
})

test('create locator throws for non-string selector', () => {
  expect(() => createLocator(42 as unknown as Parameters<typeof createLocator>[0])).toThrow(new TypeError('selector must be of type string'))
})

test('create locator throws for non-object options', () => {
  expect(() => createLocator('button', null as unknown as Parameters<typeof createLocator>[1])).toThrow(
    new TypeError('options must be of type object'),
  )
})

test('create locator throws for non-string hasText', () => {
  expect(() => createLocator('button', { hasText: 42 as unknown as string })).toThrow(new TypeError('options.hasText must be of type string'))
})

test('create locator throws for non-number nth', () => {
  expect(() => createLocator('button', { nth: '1' as unknown as number })).toThrow(new TypeError('options.nth must be of type number'))
})
