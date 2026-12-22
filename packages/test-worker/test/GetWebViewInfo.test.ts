import { expect, test } from '@jest/globals'
import { RendererWorker } from '@lvce-editor/rpc-registry'
import * as GetWebViewInfo from '../src/parts/GetWebViewInfo/GetWebViewInfo.ts'

test('getWebViewInfo: calls RendererWorker.invoke with correct method and webViewId', async (): Promise<void> => {
  const mockWebViewInfo = {
    origin: 'https://example.com',
    title: 'Test WebView',
    uid: 'test-uid-123',
  }

  using mockRpc = RendererWorker.registerMockRpc({
    async 'WebView.getWebViewInfo2'(webViewId: string): Promise<unknown> {
      return mockWebViewInfo
    },
  })

  const result: unknown = await GetWebViewInfo.getWebViewInfo('test-webview-id')

  expect(result).toStrictEqual(mockWebViewInfo)
  expect(mockRpc.invocations).toStrictEqual([['WebView.getWebViewInfo2', 'test-webview-id']])
})

test('getWebViewInfo: handles different webViewId values', async (): Promise<void> => {
  const mockWebViewInfo = {
    origin: 'https://example.com',
    title: 'Different WebView',
    uid: 'different-uid-456',
  }

  using mockRpc = RendererWorker.registerMockRpc({
    async 'WebView.getWebViewInfo2'(webViewId: string): Promise<unknown> {
      return mockWebViewInfo
    },
  })

  const result: unknown = await GetWebViewInfo.getWebViewInfo('different-webview-id')

  expect(result).toStrictEqual(mockWebViewInfo)
  expect(mockRpc.invocations).toStrictEqual([['WebView.getWebViewInfo2', 'different-webview-id']])
})

test('getWebViewInfo: propagates errors from RendererWorker.invoke', async (): Promise<void> => {
  using mockRpc = RendererWorker.registerMockRpc({
    'WebView.getWebViewInfo2'(webViewId: string): Promise<unknown> {
      return Promise.reject(new Error('WebView not found'))
    },
  })

  await expect(GetWebViewInfo.getWebViewInfo('non-existent-id')).rejects.toThrow('WebView not found')
  expect(mockRpc.invocations).toStrictEqual([['WebView.getWebViewInfo2', 'non-existent-id']])
})
