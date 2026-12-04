import { expect, test, describe } from '@jest/globals'
import { createUrlWithQueryParameter } from '../src/parts/CreateUrlWithQueryParameter/CreateUrlWithQueryParameter.ts'

const mockLocationHref = 'http://localhost:3000'

describe('createUrlWithQueryParameter', () => {
  test.each([
    { name: 'adds time query parameter to URL', preserved: 'https://example.com', url: 'https://example.com' },
    { name: 'preserves existing URL structure', preserved: '/path/to/resource', url: 'https://example.com/path/to/resource' },
    { name: 'handles URLs with existing query parameters', preserved: 'existing=param', url: 'https://example.com?existing=param' },
    { name: 'handles relative URLs', preserved: '/relative/path', url: '/relative/path' },
    { name: 'handles empty string URL', preserved: mockLocationHref, url: '' },
    { name: 'handles URLs with fragments', preserved: '#section', url: 'https://example.com#section' },
  ])('$name', ({ preserved, url }) => {
    const time = Date.now()
    const result = createUrlWithQueryParameter(url, mockLocationHref, time)

    expect(result).toContain(preserved)
    expect(new URL(result).searchParams.get('time')).toBe(String(time))
  })

  test('time parameter is numeric timestamp', () => {
    const url = 'https://example.com'
    const time = 1_234_567_890
    const result = createUrlWithQueryParameter(url, mockLocationHref, time)

    const urlObj = new URL(result)
    const timeParam = urlObj.searchParams.get('time')

    expect(timeParam).toBe('1234567890')
  })

  test('generates timestamps on subsequent calls', () => {
    const url = 'https://example.com'
    const time1 = 1_234_567_890
    const time2 = 1_234_567_891
    const result1 = createUrlWithQueryParameter(url, mockLocationHref, time1)
    const result2 = createUrlWithQueryParameter(url, mockLocationHref, time2)

    const urlObj1 = new URL(result1)
    const urlObj2 = new URL(result2)

    const timeParam1 = urlObj1.searchParams.get('time')
    const timeParam2 = urlObj2.searchParams.get('time')

    expect(timeParam1).toBe('1234567890')
    expect(timeParam2).toBe('1234567891')
  })
})
