import { expect, test } from '@jest/globals'
import type { TestInfoItem } from '../src/parts/TestInfoCache/TestInfoItem.ts'
import { getHotReloadArgs } from '../src/parts/GetHotReloadArgs/GetHotReloadArgs.ts'

const mockLocationHref = 'http://localhost:3000'
const mockTime = 1_234_567_890

const createMockTestInfoItem = (overrides?: Partial<TestInfoItem>): TestInfoItem => ({
  assetDir: '/assets',
  inProgress: false,
  platform: 1,
  url: 'https://example.com/test.js',
  ...overrides,
})

test('returns shouldHotReload false when latestItem is undefined', () => {
  const result = getHotReloadArgs(undefined, mockLocationHref, mockTime)

  expect(result).toStrictEqual({
    assetDir: '',
    platform: 0,
    shouldHotReload: false,
    url: '',
  })
})

test('returns shouldHotReload false when inProgress is true', () => {
  const latestItem = createMockTestInfoItem({ inProgress: true })
  const result = getHotReloadArgs(latestItem, mockLocationHref, mockTime)

  expect(result).toStrictEqual({
    assetDir: '',
    platform: 0,
    shouldHotReload: false,
    url: '',
  })
})

test('returns shouldHotReload true when latestItem is valid and inProgress is false', () => {
  const latestItem = createMockTestInfoItem({
    assetDir: '/my-assets',
    inProgress: false,
    platform: 2,
    url: 'https://example.com/bundle.js',
  })

  const result = getHotReloadArgs(latestItem, mockLocationHref, mockTime)

  expect(result).toStrictEqual({
    assetDir: '/my-assets',
    platform: 2,
    shouldHotReload: true,
    url: `https://example.com/bundle.js?time=${mockTime}`,
  })
})

test('adds time query parameter to URL', () => {
  const latestItem = createMockTestInfoItem({
    url: 'https://example.com/test.js',
  })
  const time = 9_876_543_210

  const result = getHotReloadArgs(latestItem, mockLocationHref, time)

  expect(result).toStrictEqual({
    assetDir: '/assets',
    platform: 1,
    shouldHotReload: true,
    url: `https://example.com/test.js?time=${time}`,
  })
})

test('preserves assetDir from latestItem', () => {
  const assetDir = '/custom/assets/path'
  const latestItem = createMockTestInfoItem({ assetDir })

  const result = getHotReloadArgs(latestItem, mockLocationHref, mockTime)

  expect(result).toStrictEqual({
    assetDir,
    platform: 1,
    shouldHotReload: true,
    url: `https://example.com/test.js?time=${mockTime}`,
  })
})

test('preserves platform from latestItem', () => {
  const platform = 5
  const latestItem = createMockTestInfoItem({ platform })

  const result = getHotReloadArgs(latestItem, mockLocationHref, mockTime)

  expect(result).toStrictEqual({
    assetDir: '/assets',
    platform,
    shouldHotReload: true,
    url: `https://example.com/test.js?time=${mockTime}`,
  })
})

test('handles different URL formats', () => {
  const testCases = [
    { expected: `https://example.com/test.js?time=${mockTime}`, url: 'https://example.com/test.js' },
    { expected: `https://example.com:8080/path/to/file.js?time=${mockTime}`, url: 'https://example.com:8080/path/to/file.js' },
    { expected: `http://localhost:3000/relative/path.js?time=${mockTime}`, url: '/relative/path.js' },
    { expected: `https://example.com/test.js?existing=param&time=${mockTime}`, url: 'https://example.com/test.js?existing=param' },
  ]

  for (const testCase of testCases) {
    const latestItem = createMockTestInfoItem({ url: testCase.url })

    const result = getHotReloadArgs(latestItem, mockLocationHref, mockTime)

    expect(result).toStrictEqual({
      assetDir: '/assets',
      platform: 1,
      shouldHotReload: true,
      url: testCase.expected,
    })
  }
})

test('handles empty assetDir', () => {
  const latestItem = createMockTestInfoItem({ assetDir: '' })

  const result = getHotReloadArgs(latestItem, mockLocationHref, mockTime)

  expect(result).toStrictEqual({
    assetDir: '',
    platform: 1,
    shouldHotReload: true,
    url: `https://example.com/test.js?time=${mockTime}`,
  })
})

test('handles platform 0', () => {
  const latestItem = createMockTestInfoItem({ platform: 0 })

  const result = getHotReloadArgs(latestItem, mockLocationHref, mockTime)

  expect(result).toStrictEqual({
    assetDir: '/assets',
    platform: 0,
    shouldHotReload: true,
    url: `https://example.com/test.js?time=${mockTime}`,
  })
})

test('uses locationHref for query parameter construction', () => {
  const latestItem = createMockTestInfoItem()
  const customLocationHref = 'http://custom-host:9000'

  const result = getHotReloadArgs(latestItem, customLocationHref, mockTime)

  expect(result).toStrictEqual({
    assetDir: '/assets',
    platform: 1,
    shouldHotReload: true,
    url: `https://example.com/test.js?time=${mockTime}`,
  })
})
