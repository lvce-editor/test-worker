import { expect, test } from '@jest/globals'
import { RendererWorker } from '@lvce-editor/rpc-registry'
import type { ILocatorInternal } from '../src/parts/ILocatorInternal/ILocatorInternal.ts'
import * as ConditionType from '../src/parts/ConditionType/ConditionType.ts'
import { parseCssSelector } from '../src/parts/ParseCssSelector/ParseCssSelector.ts'
import * as Dom from '../src/parts/TestFrameWorkComponentDom/TestFrameWorkComponentDom.ts'

const createLocator = (selector: string): ILocatorInternal => {
  return {
    _parsed: parseCssSelector(selector),
    _selector: selector,
  }
}

const createMockRpc = (values: Record<string, unknown>): ReturnType<typeof RendererWorker.registerMockRpc> => {
  return RendererWorker.registerMockRpc({
    'TestFrameWork.checkConditionError'(_method: string, _conditionLocator: unknown, options: { readonly key: string }) {
      return values[options.key]
    },
  })
}

test('getElementHeight reads offsetHeight', async () => {
  const locator = createLocator('.Main .EditorGroup')
  using mockRpc = createMockRpc({ offsetHeight: { actual: 240, wasFound: true } })
  expect(await Dom.getElementHeight(locator)).toBe(240)
  expect(mockRpc.invocations).toStrictEqual([
    ['TestFrameWork.checkConditionError', ConditionType.ToHaveJSProperty, locator._parsed, { key: 'offsetHeight' }],
  ])
})

test('getElementWidth reads offsetWidth', async () => {
  const locator = createLocator('.SashBorder')
  using mockRpc = createMockRpc({ offsetWidth: { actual: 4, wasFound: true } })
  expect(await Dom.getElementWidth(locator)).toBe(4)
  expect(mockRpc.invocations[0][3]).toStrictEqual({ key: 'offsetWidth' })
})

test('getElementX and getElementY read offsetLeft and offsetTop', async () => {
  const locator = createLocator('.Sash')
  using mockRpc = createMockRpc({
    offsetLeft: { actual: 12, wasFound: true },
    offsetTop: { actual: 34, wasFound: true },
  })
  expect(await Dom.getElementX(locator)).toBe(12)
  expect(await Dom.getElementY(locator)).toBe(34)
  expect(mockRpc.invocations.map((invocation) => invocation[3])).toStrictEqual([{ key: 'offsetLeft' }, { key: 'offsetTop' }])
})

test('getElementBounds returns x, y, width and height', async () => {
  const locator = createLocator('.Main .EditorGroup')
  using mockRpc = createMockRpc({
    offsetHeight: { actual: 400, wasFound: true },
    offsetLeft: { actual: 1, wasFound: true },
    offsetTop: { actual: 2, wasFound: true },
    offsetWidth: { actual: 300, wasFound: true },
  })
  expect(await Dom.getElementBounds(locator)).toStrictEqual({ height: 400, width: 300, x: 1, y: 2 })
  expect(mockRpc.invocations).toHaveLength(4)
})

test('element not found rejects with a clear error', async () => {
  const locator = createLocator('.Missing')
  using mockRpc = createMockRpc({ offsetHeight: { actual: '', wasFound: false } })
  await expect(Dom.getElementHeight(locator)).rejects.toThrow('expected .Missing to have js property offsetHeight but element was not found')
  expect(mockRpc.invocations).toHaveLength(1)
})

test('getElementBounds rejects when the element is not found', async () => {
  const locator = createLocator('.Missing')
  using _mockRpc = createMockRpc({
    offsetHeight: { actual: '', wasFound: false },
    offsetLeft: { actual: '', wasFound: false },
    offsetTop: { actual: '', wasFound: false },
    offsetWidth: { actual: '', wasFound: false },
  })
  await expect(Dom.getElementBounds(locator)).rejects.toThrow('element was not found')
})

test('non-numeric layout value rejects', async () => {
  const locator = createLocator('.Svg')
  using mockRpc = createMockRpc({ offsetHeight: { actual: undefined, wasFound: true } })
  await expect(Dom.getElementHeight(locator)).rejects.toThrow('expected .Svg to have numeric js property offsetHeight but was undefined')
  expect(mockRpc.invocations).toHaveLength(1)
})

test('non-finite layout value rejects', async () => {
  const locator = createLocator('.Svg')
  using mockRpc = createMockRpc({ offsetWidth: { actual: NaN, wasFound: true } })
  await expect(Dom.getElementWidth(locator)).rejects.toThrow('to have numeric js property offsetWidth')
  expect(mockRpc.invocations).toHaveLength(1)
})
