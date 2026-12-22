/* eslint-disable jest/no-disabled-tests */
import { expect, test } from '@jest/globals'
import { RendererWorker } from '@lvce-editor/rpc-registry'
import * as CreatePortRpc from '../src/parts/CreatePortRpc/CreatePortRpc.ts'

type Disposable = (() => Promise<void>) | (() => void)

class DisposableStore {
  private disposables: Disposable[] = []

  add(disposable: Disposable): void {
    this.disposables.push(disposable)
  }

  async dispose(): Promise<void> {
    for (const dispose of this.disposables) {
      await dispose()
    }
    this.disposables = []
  }
}

test('createPortRpc: creates RPC successfully with ready message', async (): Promise<void> => {
  const webViewId = 'test-webview-123'
  const mockWebViewInfo = {
    origin: 'https://example.com',
    title: 'Test WebView',
    uid: 12_345,
  }

  const store = new DisposableStore()

  // Mock RendererWorker for GetWebViewInfo and SetWebViewPort
  using mockRpc = RendererWorker.registerMockRpc({
    async 'WebView.getWebViewInfo2'(webViewId: string): Promise<unknown> {
      return mockWebViewInfo
    },
    async 'WebView.setPort'(uid: number, port: MessagePort, origin: string, portType: string): Promise<void> {
      store.add(() => port.close())
      // Simulate sending ready message after port is set
      port.postMessage('ready')
    },
  })

  const result = await CreatePortRpc.createPortRpc(webViewId)

  expect(result).toBeDefined()
  expect(mockRpc.invocations).toStrictEqual([
    ['WebView.getWebViewInfo2', webViewId],
    ['WebView.setPort', mockWebViewInfo.uid, expect.any(MessagePort), mockWebViewInfo.origin, 'test'],
  ])

  store.add(async () => result.dispose())
  await store.dispose()
})

test('createPortRpc: throws error when first message is not ready', async (): Promise<void> => {
  const webViewId = 'test-webview-456'
  const mockWebViewInfo = {
    origin: 'https://example.com',
    title: 'Test WebView 2',
    uid: 67_890,
  }

  const store = new DisposableStore()

  using mockRpc = RendererWorker.registerMockRpc({
    async 'WebView.getWebViewInfo2'(webViewId: string): Promise<unknown> {
      return mockWebViewInfo
    },
    async 'WebView.setPort'(uid: number, port: MessagePort, origin: string, portType: string): Promise<void> {
      store.add(() => port.close())
      // Send wrong message instead of 'ready'
      port.postMessage('not-ready')
    },
  })

  await expect(CreatePortRpc.createPortRpc(webViewId)).rejects.toThrow('unexpected first message')
  expect(mockRpc.invocations).toStrictEqual([
    ['WebView.getWebViewInfo2', webViewId],
    ['WebView.setPort', mockWebViewInfo.uid, expect.any(MessagePort), mockWebViewInfo.origin, 'test'],
  ])

  await store.dispose()
})

test.skip('createPortRpc: propagates error from GetWebViewInfo', async (): Promise<void> => {
  const webViewId = 'non-existent-webview'

  using mockRpc = RendererWorker.registerMockRpc({
    'WebView.getWebViewInfo2'(webViewId: string): Promise<unknown> {
      return Promise.reject(new Error('WebView not found'))
    },
  })

  await expect(CreatePortRpc.createPortRpc(webViewId)).rejects.toThrow('WebView not found')
  expect(mockRpc.invocations).toStrictEqual([['WebView.getWebViewInfo2', webViewId]])
})

test('createPortRpc: propagates error from SetWebViewPort', async (): Promise<void> => {
  const webViewId = 'test-webview-error'
  const mockWebViewInfo = {
    origin: 'https://example.com',
    title: 'Error WebView',
    uid: 99_999,
  }

  const store = new DisposableStore()

  using mockRpc = RendererWorker.registerMockRpc({
    async 'WebView.getWebViewInfo2'(webViewId: string): Promise<unknown> {
      return mockWebViewInfo
    },
    'WebView.setPort'(uid: number, port: MessagePort, origin: string, portType: string): Promise<void> {
      store.add(() => port.close())
      return Promise.reject(new Error('Failed to set port'))
    },
  })

  await expect(CreatePortRpc.createPortRpc(webViewId)).rejects.toThrow('Failed to set port')
  expect(mockRpc.invocations).toStrictEqual([
    ['WebView.getWebViewInfo2', webViewId],
    ['WebView.setPort', mockWebViewInfo.uid, expect.any(MessagePort), mockWebViewInfo.origin, 'test'],
  ])

  await store.dispose()
})

test('createPortRpc: uses correct port type', async (): Promise<void> => {
  const webViewId = 'test-webview-port-type'
  const mockWebViewInfo = {
    origin: 'https://example.com',
    title: 'Port Type Test',
    uid: 11_111,
  }

  const store = new DisposableStore()

  using mockRpc = RendererWorker.registerMockRpc({
    async 'WebView.getWebViewInfo2'(webViewId: string): Promise<unknown> {
      return mockWebViewInfo
    },
    async 'WebView.setPort'(uid: number, port: MessagePort, origin: string, portType: string): Promise<void> {
      store.add(() => port.close())
      expect(portType).toBe('test')
      port.postMessage('ready')
    },
  })

  const result = await CreatePortRpc.createPortRpc(webViewId)

  expect(result).toBeDefined()
  expect(mockRpc.invocations).toStrictEqual([
    ['WebView.getWebViewInfo2', webViewId],
    ['WebView.setPort', mockWebViewInfo.uid, expect.any(MessagePort), mockWebViewInfo.origin, 'test'],
  ])

  store.add(async () => result.dispose())
  await store.dispose()
})

test('createPortRpc: handles different webViewId values', async (): Promise<void> => {
  const testCases = [
    { origin: 'https://example.com', uid: 100, webViewId: 'simple-id' },
    { origin: 'https://example.com', uid: 200, webViewId: 'complex-id-123' },
    { origin: 'https://example.com', uid: 300, webViewId: 'special-chars-!@#' },
  ]

  for (const testCase of testCases) {
    const mockWebViewInfo = {
      origin: testCase.origin,
      title: `WebView ${testCase.webViewId}`,
      uid: testCase.uid,
    }

    const store = new DisposableStore()

    using mockRpc = RendererWorker.registerMockRpc({
      async 'WebView.getWebViewInfo2'(webViewId: string): Promise<unknown> {
        return mockWebViewInfo
      },
      async 'WebView.setPort'(uid: number, port: MessagePort, origin: string, portType: string): Promise<void> {
        // Add port to store
        store.add(() => port.close())
        port.postMessage('ready')
      },
    })

    const result = await CreatePortRpc.createPortRpc(testCase.webViewId)

    expect(result).toBeDefined()
    expect(mockRpc.invocations).toStrictEqual([
      ['WebView.getWebViewInfo2', testCase.webViewId],
      ['WebView.setPort', testCase.uid, expect.any(MessagePort), testCase.origin, 'test'],
    ])

    store.add(async () => result.dispose())
    await store.dispose()
  }
})
