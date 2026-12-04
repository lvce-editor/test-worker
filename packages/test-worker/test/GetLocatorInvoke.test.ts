import { expect, test } from '@jest/globals'
import * as GetLocatorInvoke from '../src/parts/GetLocatorInvoke/GetLocatorInvoke.ts'
import * as RendererProcess from '../src/parts/RendererProcess/RendererProcess.ts'
import * as WebViewState from '../src/parts/WebViewState/WebViewState.ts'

const invoke = async (): Promise<void> => {}

test('getLocatorInvoke: webView locator', (): void => {
  WebViewState.set('web', { invoke })
  const locator = { webViewId: 'web' }
  const result: unknown = GetLocatorInvoke.getLocatorInvoke(locator)
  expect(result).toBe(invoke)
})

test('getLocatorInvoke: default to RendererProcess', (): void => {
  const locator = {}
  const result: unknown = GetLocatorInvoke.getLocatorInvoke(locator)

  expect(result).toBe(RendererProcess.invoke)
})
