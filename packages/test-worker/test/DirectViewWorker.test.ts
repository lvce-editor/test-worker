import { afterEach, expect, test } from '@jest/globals'
import { createMockRpc, type Rpc } from '@lvce-editor/rpc'
import { RendererWorker } from '@lvce-editor/rpc-registry'
import * as DirectViewWorker from '../src/parts/DirectViewWorker/DirectViewWorker.ts'
import * as RendererProcess from '../src/parts/RendererProcess/RendererProcess.ts'
import * as StatusBar from '../src/parts/TestFrameWorkComponentStatusBar/TestFrameWorkComponentStatusBar.ts'

afterEach(async () => {
  await DirectViewWorker.dispose()
  RendererProcess.state.rpc = undefined
})

test('invokes a view command through a lazy direct worker rpc', async () => {
  const rendererProcessInvocations: unknown[] = []
  const viewInvocations: unknown[] = []
  RendererProcess.state.rpc = {
    async invoke(method: string, ...args: readonly unknown[]) {
      rendererProcessInvocations.push([method, ...args])
      return 42
    },
  } as Rpc
  using mockRpc = RendererWorker.registerMockRpc({
    'SendMessagePortToExtensionHostWorker.sendMessagePortToViewWorker'(port: MessagePort): undefined {
      port.onmessage = (
        event: Readonly<MessageEvent<{ readonly method: string; readonly id: number; readonly params: readonly unknown[] }>>,
      ): void => {
        const { data, target } = event
        const replyPort = target as MessagePort
        viewInvocations.push([data.method, ...data.params])
        replyPort.postMessage({ id: data.id, jsonrpc: '2.0', result: undefined })
      }
      return undefined
    },
  })

  await DirectViewWorker.invoke('Explorer', 'Explorer.focusIndex', 3)
  await DirectViewWorker.invoke('Explorer', 'Explorer.focusNext')

  expect(rendererProcessInvocations).toStrictEqual([
    ['DirectView.getUid', 'Explorer'],
    ['DirectView.getUid', 'Explorer'],
  ])
  expect(mockRpc.invocations).toStrictEqual([
    ['SendMessagePortToExtensionHostWorker.sendMessagePortToViewWorker', expect.anything(), 'Explorer'],
    ['SendMessagePortToExtensionHostWorker.sendMessagePortToViewWorker', expect.anything(), 'Explorer'],
  ])
  expect(viewInvocations).toStrictEqual([
    ['Viewlet.executeViewletCommand', 42, 'focusIndex', 3],
    ['Viewlet.executeViewletCommand', 42, 'focusNext'],
  ])
})

test('invokes status bar item commands through the initialized direct view rpc', async () => {
  const rendererProcessInvocations: unknown[] = []
  const viewInvocations: unknown[] = []
  RendererProcess.state.rpc = {
    async invoke(method: string, ...args: readonly unknown[]) {
      rendererProcessInvocations.push([method, ...args])
      return 42
    },
  } as Rpc
  using mockRpc = RendererWorker.registerMockRpc({
    'SendMessagePortToExtensionHostWorker.sendMessagePortToViewWorker'(port: MessagePort): undefined {
      port.onmessage = (
        event: Readonly<MessageEvent<{ readonly method: string; readonly id: number; readonly params: readonly unknown[] }>>,
      ): void => {
        const { data, target } = event
        const replyPort = target as MessagePort
        viewInvocations.push([data.method, ...data.params])
        replyPort.postMessage({ id: data.id, jsonrpc: '2.0', result: undefined })
      }
      return undefined
    },
  })
  const item = {
    ariaLabel: 'test.item',
    elements: [{ type: 'text' as const, value: 'test.item' }],
    name: 'test.item',
    tooltip: 'test.item',
  }

  await StatusBar.createItemRight(item)
  await StatusBar.updateItemRight(item)

  expect(rendererProcessInvocations).toStrictEqual([
    ['DirectView.getUid', 'StatusBar'],
    ['DirectView.getUid', 'StatusBar'],
  ])
  expect(mockRpc.invocations).toStrictEqual([
    ['SendMessagePortToExtensionHostWorker.sendMessagePortToViewWorker', expect.anything(), 'StatusBar'],
    ['SendMessagePortToExtensionHostWorker.sendMessagePortToViewWorker', expect.anything(), 'StatusBar'],
  ])
  expect(viewInvocations).toStrictEqual([
    ['Viewlet.executeViewletCommand', 42, 'itemRightCreate', item],
    ['Viewlet.executeViewletCommand', 42, 'itemRightUpdate', item],
  ])
})

test('uses renderer worker before direct connections are initialized', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Explorer.focusIndex'() {},
  })

  await DirectViewWorker.invoke('Explorer', 'Explorer.focusIndex', 3)

  expect(mockRpc.invocations).toStrictEqual([['Explorer.focusIndex', 3]])
})

test('uses renderer worker when direct view lookup is unavailable', async () => {
  RendererProcess.state.rpc = createMockRpc({
    commandMap: {
      'DirectView.getUid'() {
        throw new Error('Command not found DirectView.getUid')
      },
    },
  })
  using mockRpc = RendererWorker.registerMockRpc({
    'Explorer.focusIndex'() {},
  })

  await DirectViewWorker.invoke('Explorer', 'Explorer.focusIndex', 3)

  expect(mockRpc.invocations).toStrictEqual([['Explorer.focusIndex', 3]])
})

test.each([
  'ActivityBar.handleSideBarHidden',
  'About.showAbout',
  'Chat.handleInputCut',
  'Chat.handleInputPaste',
  'Chat.getComposerSelection',
  'Chat.selectIndex',
  'Chat.setNewChatModelPickerEnabled',
  'ChatDebug.setIndexedDbSupportForTest',
  'ChatDebug.getPayload',
  'ChatDebug.getResponse',
  'DiffView.setWordWrap',
  'ExtensionDetail.selectFeature',
  'Explorer.restoreState',
  'LanguageModels.addModel',
  'LanguageModels.clearFilterInput',
  'LanguageModels.removeModel',
  'Main.closeTabsLeft',
  'Main.focusFirst',
  'Main.focusLast',
  'Main.openKeyBindings',
  'Main.saveAll',
  'QuickPick.showCommands',
  'Search.focusPage',
  'Search.handleInputConextMenu',
  'Search.openDetails',
  'StatusBar.updateStatusBarItems',
])('keeps %s on renderer worker', async (commandId) => {
  RendererProcess.state.rpc = {} as Rpc
  using mockRpc = RendererWorker.registerMockRpc({
    [commandId]() {},
  })

  const rpcId = commandId.slice(0, commandId.indexOf('.'))
  await DirectViewWorker.invoke(rpcId, commandId, 'argument')

  expect(mockRpc.invocations).toStrictEqual([[commandId, 'argument']])
})

test('reconnects after a view worker is recreated between commands', async () => {
  const closedPorts: Promise<void>[] = []
  let generation = 1
  RendererProcess.state.rpc = {
    async invoke() {
      return generation
    },
  } as unknown as Rpc
  using mockRpc = RendererWorker.registerMockRpc({
    'SendMessagePortToExtensionHostWorker.sendMessagePortToViewWorker'(port: MessagePort): undefined {
      const connectedGeneration = generation
      const closed = Promise.withResolvers<void>()
      closedPorts.push(closed.promise)
      port.addEventListener('close', () => closed.resolve())
      port.onmessage = (
        event: Readonly<MessageEvent<{ readonly method: string; readonly id: number; readonly params: readonly unknown[] }>>,
      ): void => {
        const { data, target } = event
        if (connectedGeneration === generation) {
          ;(target as MessagePort).postMessage({ id: data.id, jsonrpc: '2.0', result: connectedGeneration })
        } else {
          ;(target as MessagePort).postMessage({
            error: { code: -32_001, message: 'The previous view worker was disposed' },
            id: data.id,
            jsonrpc: '2.0',
          })
        }
      }
      return undefined
    },
  })

  await expect(DirectViewWorker.invoke('About', 'About.focusNext')).resolves.toBe(1)
  generation = 2
  await expect(DirectViewWorker.invoke('About', 'About.focusPrevious')).resolves.toBe(2)
  expect(mockRpc.invocations).toHaveLength(2)
  await Promise.all(closedPorts)
})

test('finishing another command keeps the first command connection alive', async () => {
  RendererProcess.state.rpc = {
    async invoke() {
      return 42
    },
  } as unknown as Rpc
  const firstReceived = Promise.withResolvers<() => void>()
  using mockRpc = RendererWorker.registerMockRpc({
    'SendMessagePortToExtensionHostWorker.sendMessagePortToViewWorker'(port: MessagePort): undefined {
      port.onmessage = (
        event: Readonly<MessageEvent<{ readonly method: string; readonly id: number; readonly params: readonly unknown[] }>>,
      ): void => {
        const { data, target } = event
        const reply = (): void => (target as MessagePort).postMessage({ id: data.id, jsonrpc: '2.0', result: data.params[1] })
        if (data.params[1] === 'focusNext') {
          firstReceived.resolve(reply)
        } else {
          reply()
        }
      }
      return undefined
    },
  })

  const first = DirectViewWorker.invoke('About', 'About.focusNext')
  const completeFirst = await firstReceived.promise
  await expect(DirectViewWorker.invoke('About', 'About.focusPrevious')).resolves.toBe('focusPrevious')
  completeFirst()
  await expect(first).resolves.toBe('focusNext')
  expect(mockRpc.invocations).toHaveLength(2)
})
