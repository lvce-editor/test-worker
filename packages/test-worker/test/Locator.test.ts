import { expect, test } from '@jest/globals'
import { RendererWorker } from '@lvce-editor/rpc-registry'
import { createLocator } from '../src/parts/CreateLocator/CreateLocator.ts'
import { Locator } from '../src/parts/Locator/Locator.ts'

test('create', () => {
  const selector = 'button'
  const options = {}
  expect(createLocator(selector, options)).toMatchObject({
    _parsed: [
      {
        selector: 'button',
        type: 1,
      },
    ],
    _selector: 'button',
  })
})

test('click', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'TestFrameWork.performAction'() {
      return undefined
    },
  })
  const selector = 'button'
  const options = {}
  const locator = createLocator(selector, options)
  // eslint-disable-next-line @typescript-eslint/no-deprecated -- Verify backward compatibility of deprecated locator actions.
  await locator.click()
  expect(mockRpc.invocations).toStrictEqual([
    [
      'TestFrameWork.performAction',
      locator,
      'click',
      {
        bubbles: true,
        button: 0,
        cancable: true,
        detail: 1,
      },
    ],
  ])
})

test('hover', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'TestFrameWork.performAction'() {
      return undefined
    },
  })
  const selector = 'button'
  const options = {}
  const locator = createLocator(selector, options)
  // eslint-disable-next-line @typescript-eslint/no-deprecated -- Verify backward compatibility of deprecated locator actions.
  await locator.hover()
  expect(mockRpc.invocations).toStrictEqual([
    [
      'TestFrameWork.performAction',
      locator,
      'hover',
      {
        bubbles: true,
        cancable: true,
      },
    ],
  ])
})

test('type', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'TestFrameWork.performAction'() {
      return undefined
    },
  })
  const selector = 'button'
  const options = {}
  const locator = createLocator(selector, options)
  // eslint-disable-next-line @typescript-eslint/no-deprecated -- Verify backward compatibility of deprecated locator actions.
  await locator.type('a')
  expect(mockRpc.invocations).toStrictEqual([
    [
      'TestFrameWork.performAction',
      locator,
      'type',
      {
        text: 'a',
      },
    ],
  ])
})

test('first', () => {
  const selector = 'button'
  const options = {}
  const locator = createLocator(selector, options)
  expect(locator.first()).toMatchObject({
    _parsed: [
      {
        selector: 'button',
        type: 1,
      },
      {
        index: 0,
        type: 4,
      },
    ],
  })
})

test('locator with nth', () => {
  const selector = 'button'
  const options = { nth: 2 }
  const locator = createLocator(selector, options)
  const subLocator = locator.locator('span') as ReturnType<typeof createLocator>
  expect(subLocator._selector).toBe('button span')
  expect(subLocator._parsed).toStrictEqual([
    {
      selector: 'button',
      type: 1,
    },
    {
      index: 2,
      type: 4,
    },
    {
      selector: 'span',
      type: 1,
    },
  ])
})

test('locator without nth', () => {
  const selector = 'button'
  const options = {}
  const locator = createLocator(selector, options)
  const subLocator = locator.locator('span') as ReturnType<typeof createLocator>
  expect(subLocator._selector).toBe('button span')
})

test('nth', () => {
  const selector = 'button'
  const options = {}
  const locator = createLocator(selector, options)
  const nthLocator = locator.nth(1)
  expect(nthLocator as unknown).toMatchObject({
    _parsed: [
      {
        selector: 'button',
        type: 1,
      },
      {
        index: 1,
        type: 4,
      },
    ],
    _selector: 'button',
  })
})

test('dispatchEvent', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'TestFrameWork.performAction'() {
      return undefined
    },
  })
  const selector = 'button'
  const options = {}
  const locator = createLocator(selector, options)
  // eslint-disable-next-line @typescript-eslint/no-deprecated -- Verify backward compatibility of deprecated locator actions.
  await locator.dispatchEvent('click', '{"bubbles": true}')
  expect(mockRpc.invocations).toStrictEqual([
    [
      'TestFrameWork.performAction',
      locator,
      'dispatchEvent',
      {
        init: '{"bubbles": true}',
        type: 'click',
      },
    ],
  ])
})

test('constructor throws for non-object options', () => {
  expect(() => new Locator('button', null as unknown as ConstructorParameters<typeof Locator>[1])).toThrow(
    new TypeError('options must be of type object'),
  )
})

test('constructor throws for non-string hasText', () => {
  expect(() => new Locator('button', { hasText: 42 as unknown as string })).toThrow(new TypeError('options.hasText must be of type string'))
})

test('constructor throws for non-number nth', () => {
  expect(() => new Locator('button', { nth: '1' as unknown as number })).toThrow(new TypeError('options.nth must be of type number'))
})

test('constructor parses selector', () => {
  expect(new Locator('.button text=Save')).toMatchObject({
    _parsed: [
      {
        selector: '.button',
        type: 1,
      },
      {
        text: 'Save',
        type: 2,
      },
    ],
  })
})

test('constructor throws for unsupported selector', () => {
  expect(() => new Locator('buttonish')).toThrow(new Error('unsupported selector: buttonish'))
})
