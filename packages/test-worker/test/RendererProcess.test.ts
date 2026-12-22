import type { Rpc } from '@lvce-editor/rpc'
import { afterEach, expect, jest, test } from '@jest/globals'
import { RendererWorker } from '@lvce-editor/rpc-registry'
import * as RendererProcess from '../src/parts/RendererProcess/RendererProcess.ts'

const directInvoke = jest.fn<(...params: readonly unknown[]) => Promise<unknown>>()
const directRpc = {
  dispose: async (): Promise<void> => {},
  invoke: directInvoke,
} as unknown as Rpc

afterEach(async () => {
  await RendererProcess.state.rpc?.dispose()
  RendererProcess.state.rpc = undefined
  directInvoke.mockReset()
})

test('initialize creates a lazy direct rpc and sends its message port to the renderer process', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'SendMessagePortToExtensionHostWorker.sendMessagePortToRendererProcess'(port: MessagePort): undefined {
      port.onmessage = (event: MessageEvent): void => {
        const { data } = event
        port.postMessage({
          id: data.id,
          jsonrpc: '2.0',
          result: 123,
        })
      }
      return undefined
    },
  })

  await RendererProcess.initialize()

  await expect(RendererProcess.invoke('TestFrameWork.checkSingleElementCondition', { selector: '.Editor' })).resolves.toBe(123)
  expect(mockRpc.invocations).toStrictEqual([
    ['SendMessagePortToExtensionHostWorker.sendMessagePortToRendererProcess', expect.anything(), 'HandleMessagePort.handleMessagePort', 'TestWorker'],
  ])
})

test('invoke uses the direct renderer process rpc when initialized', async () => {
  directInvoke.mockResolvedValue({ error: false })
  RendererProcess.set(directRpc)

  await expect(RendererProcess.invoke('TestFrameWork.checkSingleElementCondition', { selector: '.Editor' })).resolves.toStrictEqual({ error: false })

  expect(directInvoke).toHaveBeenCalledTimes(1)
  expect(directInvoke).toHaveBeenCalledWith('TestFrameWork.checkSingleElementCondition', { selector: '.Editor' })
})

test('invoke falls back to the renderer worker before initialization', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'TestFrameWork.showOverlay'() {
      return undefined
    },
  })

  await RendererProcess.invoke('TestFrameWork.showOverlay', 'pass', 'green', 'passed')

  expect(mockRpc.invocations).toStrictEqual([['TestFrameWork.showOverlay', 'pass', 'green', 'passed']])
})
