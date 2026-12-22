import { expect, test } from '@jest/globals'
import { RendererWorker } from '@lvce-editor/rpc-registry'
import * as StatusBar from '../src/parts/TestFrameWorkComponentStatusBar/TestFrameWorkComponentStatusBar.ts'

test('update calls StatusBar.updateStatusBarItems', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'StatusBar.updateStatusBarItems'() {
      return undefined
    },
  })
  await StatusBar.update()
  expect(mockRpc.invocations).toStrictEqual([['StatusBar.updateStatusBarItems']])
})

test('createItemRight forwards the item', async () => {
  const item = {
    ariaLabel: 'test.item',
    elements: [{ type: 'text' as const, value: 'test.item' }],
    name: 'test.item',
    tooltip: 'test.item',
  }
  using mockRpc = RendererWorker.registerMockRpc({
    'StatusBar.itemRightCreate'() {
      return undefined
    },
  })
  await StatusBar.createItemRight(item)
  expect(mockRpc.invocations).toStrictEqual([['StatusBar.itemRightCreate', item]])
})

test('updateItemRight forwards the item', async () => {
  const item = {
    ariaLabel: 'test.item',
    elements: [{ type: 'text' as const, value: 'test.item' }],
    name: 'test.item',
    tooltip: 'test.item',
  }
  using mockRpc = RendererWorker.registerMockRpc({
    'StatusBar.itemRightUpdate'() {
      return undefined
    },
  })
  await StatusBar.updateItemRight(item)
  expect(mockRpc.invocations).toStrictEqual([['StatusBar.itemRightUpdate', item]])
})

test('updateItemLeft forwards the item', async () => {
  const item = {
    ariaLabel: 'test.item',
    elements: [{ type: 'text' as const, value: 'test.item' }],
    name: 'test.item',
    tooltip: 'test.item',
  }
  using mockRpc = RendererWorker.registerMockRpc({
    'StatusBar.itemLeftUpdate'() {
      return undefined
    },
  })
  await StatusBar.updateItemLeft(item)
  expect(mockRpc.invocations).toStrictEqual([['StatusBar.itemLeftUpdate', item]])
})

test('handleExtensionsChanged invokes StatusBar.handleExtensionsChanged', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'StatusBar.handleExtensionsChanged'() {
      return undefined
    },
  })
  await StatusBar.handleExtensionsChanged()
  expect(mockRpc.invocations).toStrictEqual([['StatusBar.handleExtensionsChanged']])
})

test('handleContextMenu forwards button and coordinates', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'StatusBar.handleContextMenu'() {
      return undefined
    },
  })
  await StatusBar.handleContextMenu(2, 120, 240)
  expect(mockRpc.invocations).toStrictEqual([['StatusBar.handleContextMenu', 2, 120, 240]])
})

test('click invokes the item by name', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'StatusBar.handleClick'() {
      return undefined
    },
  })
  await StatusBar.click('Problems')
  expect(mockRpc.invocations).toStrictEqual([['StatusBar.handleClick', 'Problems']])
})
