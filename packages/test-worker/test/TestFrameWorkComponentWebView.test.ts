import { expect, jest, test } from '@jest/globals'
import { createMockRpc } from '@lvce-editor/rpc'
import * as WebViewState from '../src/parts/WebViewState/WebViewState.ts'

const mockRpc = createMockRpc({ commandMap: {} })

jest.unstable_mockModule('../src/parts/CreatePortRpc/CreatePortRpc.ts', () => ({
  createPortRpc: async (): Promise<typeof mockRpc> => mockRpc,
}))

const WebView = await import('../src/parts/TestFrameWorkComponentWebView/TestFrameWorkComponentWebView.ts')

test('fromId: sets WebViewState and returns locator with webViewId', async () => {
  const webViewId = 'webview-1'
  const api = await WebView.fromId(webViewId)
  expect(WebViewState.get(webViewId)).toBe(mockRpc)
  const locator = api.locator('button', { nth: 1 })
  expect(locator.webViewId).toBe(webViewId)
})
