import { expect, test } from '@jest/globals'
import { RendererWorker } from '@lvce-editor/rpc-registry'
import * as TitleBar from '../src/parts/TestFrameWorkComponentTitleBarMenuBar/TestFrameWorkComponentTitleBarMenuBar.ts'

test('closeMenu', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'TitleBar.closeMenu'() {
      return undefined
    },
  })

  await TitleBar.closeMenu()
  expect(mockRpc.invocations).toStrictEqual([['TitleBar.closeMenu']])
})

test('focus', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'TitleBar.focus'() {
      return undefined
    },
  })

  await TitleBar.focus()
  expect(mockRpc.invocations).toStrictEqual([['TitleBar.focus']])
})

test('focusFirst', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'TitleBar.focusFirst'() {
      return undefined
    },
  })

  await TitleBar.focusFirst()
  expect(mockRpc.invocations).toStrictEqual([['TitleBar.focusFirst']])
})

test('setTitleTemplate', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'TitleBar.setTitleTemplate'() {
      return undefined
    },
  })

  await TitleBar.setTitleTemplate('{fileName} - {folderName}')
  expect(mockRpc.invocations).toStrictEqual([['TitleBar.setTitleTemplate', '{fileName} - {folderName}']])
})

test('setWidth', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'TitleBar.setWidth'() {
      return undefined
    },
  })

  await TitleBar.setWidth(900)
  expect(mockRpc.invocations).toStrictEqual([['TitleBar.setWidth', 900]])
})

test('handleWorkspaceChange', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'TitleBar.handleWorkspaceChange'() {
      return undefined
    },
  })

  await TitleBar.handleWorkspaceChange('/workspace/project')
  expect(mockRpc.invocations).toStrictEqual([['TitleBar.handleWorkspaceChange', '/workspace/project']])
})

test('focusIndex', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'TitleBar.focusIndex'() {
      return undefined
    },
  })

  await TitleBar.focusIndex(4)
  expect(mockRpc.invocations).toStrictEqual([['TitleBar.focusIndex', 4]])
})

test('focusLast', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'TitleBar.focusLast'() {
      return undefined
    },
  })

  await TitleBar.focusLast()
  expect(mockRpc.invocations).toStrictEqual([['TitleBar.focusLast']])
})

test('focusNext', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'TitleBar.focusNext'() {
      return undefined
    },
  })

  await TitleBar.focusNext()
  expect(mockRpc.invocations).toStrictEqual([['TitleBar.focusNext']])
})

test('focusPrevious', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'TitleBar.focusPrevious'() {
      return undefined
    },
  })

  await TitleBar.focusPrevious()
  expect(mockRpc.invocations).toStrictEqual([['TitleBar.focusPrevious']])
})

test('handleKeyArrowDown', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'TitleBar.handleKeyArrowDown'() {
      return undefined
    },
  })

  await TitleBar.handleKeyArrowDown()
  expect(mockRpc.invocations).toStrictEqual([['TitleBar.handleKeyArrowDown']])
})

test('handleKeyArrowLeft', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'TitleBar.handleKeyArrowLeft'() {
      return undefined
    },
  })

  await TitleBar.handleKeyArrowLeft()
  expect(mockRpc.invocations).toStrictEqual([['TitleBar.handleKeyArrowLeft']])
})

test('handleKeyArrowRight', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'TitleBar.handleKeyArrowRight'() {
      return undefined
    },
  })

  await TitleBar.handleKeyArrowRight()
  expect(mockRpc.invocations).toStrictEqual([['TitleBar.handleKeyArrowRight']])
})

test('handleKeyArrowUp', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'TitleBar.handleKeyArrowUp'() {
      return undefined
    },
  })

  await TitleBar.handleKeyArrowUp()
  expect(mockRpc.invocations).toStrictEqual([['TitleBar.handleKeyArrowUp']])
})

test('handleKeyEnd', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'TitleBar.handleKeyEnd'() {
      return undefined
    },
  })

  await TitleBar.handleKeyEnd()
  expect(mockRpc.invocations).toStrictEqual([['TitleBar.handleKeyEnd']])
})

test('handleKeyHome', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'TitleBar.handleKeyHome'() {
      return undefined
    },
  })

  await TitleBar.handleKeyHome()
  expect(mockRpc.invocations).toStrictEqual([['TitleBar.handleKeyHome']])
})

test('handleKeySpace', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'TitleBar.handleKeySpace'() {
      return undefined
    },
  })

  await TitleBar.handleKeySpace()
  expect(mockRpc.invocations).toStrictEqual([['TitleBar.handleKeySpace']])
})

test('handleKeyEscape', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'TitleBar.handleKeyEscape'() {
      return undefined
    },
  })

  await TitleBar.handleKeyEscape()
  expect(mockRpc.invocations).toStrictEqual([['TitleBar.handleKeyEscape']])
})

test('toggleIndex', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'TitleBar.toggleIndex'() {
      return undefined
    },
  })

  await TitleBar.toggleIndex(2)
  expect(mockRpc.invocations).toStrictEqual([['TitleBar.toggleIndex', 2]])
})

test('toggleMenu', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'TitleBar.toggleMenu'() {
      return undefined
    },
  })

  await TitleBar.toggleMenu()
  expect(mockRpc.invocations).toStrictEqual([['TitleBar.toggleMenu']])
})

test('handleContextMenu', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'TitleBar.handleContextMenu'() {
      return undefined
    },
  })

  await TitleBar.handleContextMenu(1, 150, 50)
  expect(mockRpc.invocations).toStrictEqual([['TitleBar.handleContextMenu', 1, 150, 50]])
})

test('setWidth waits for the command to complete', async () => {
  const { promise, resolve } = Promise.withResolvers<void>()
  using mockRpc = RendererWorker.registerMockRpc({
    'TitleBar.setWidth'() {
      return promise
    },
  })
  let completed = false
  const pending = (async (): Promise<void> => {
    await TitleBar.setWidth(900)
    completed = true
  })()
  await Promise.resolve()
  expect(completed).toBe(false)
  resolve()
  await pending
  expect(completed).toBe(true)
  expect(mockRpc.invocations).toStrictEqual([['TitleBar.setWidth', 900]])
})

test('handleWorkspaceChange propagates command errors', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'TitleBar.handleWorkspaceChange'() {
      throw new Error('workspace change failed')
    },
  })
  await expect(TitleBar.handleWorkspaceChange('/workspace/project')).rejects.toThrow('workspace change failed')
  expect(mockRpc.invocations).toStrictEqual([['TitleBar.handleWorkspaceChange', '/workspace/project']])
})

test('hideCommandCenter', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'TitleBar.hideCommandCenter'() {
      return undefined
    },
  })

  await TitleBar.hideCommandCenter()
  expect(mockRpc.invocations).toStrictEqual([['TitleBar.hideCommandCenter']])
})

test('showCommandCenter', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'TitleBar.showCommandCenter'() {
      return undefined
    },
  })

  await TitleBar.showCommandCenter()
  expect(mockRpc.invocations).toStrictEqual([['TitleBar.showCommandCenter']])
})

test('handleCommandCenterClick', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'TitleBar.handleCommandCenterClick'() {
      return undefined
    },
  })

  await TitleBar.handleCommandCenterClick()
  expect(mockRpc.invocations).toStrictEqual([['TitleBar.handleCommandCenterClick']])
})

test('handleCommandCenterKeyDown', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'TitleBar.handleCommandCenterKeyDown'() {
      return undefined
    },
  })

  await TitleBar.handleCommandCenterKeyDown('Enter')
  expect(mockRpc.invocations).toStrictEqual([['TitleBar.handleCommandCenterKeyDown', 'Enter']])
})

test('handleClick', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'TitleBar.handleClick'() {
      return undefined
    },
  })

  await TitleBar.handleClick(0, 2)
  expect(mockRpc.invocations).toStrictEqual([['TitleBar.handleClick', 0, 2]])
})

test('handleMenuClick', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'TitleBar.handleMenuClick'() {
      return undefined
    },
  })

  await TitleBar.handleMenuClick(0, 4)
  expect(mockRpc.invocations).toStrictEqual([['TitleBar.handleMenuClick', 0, 4]])
})

test('handleMouseOver', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'TitleBar.handleMouseOver'() {
      return undefined
    },
  })

  await TitleBar.handleMouseOver(7)
  expect(mockRpc.invocations).toStrictEqual([['TitleBar.handleMouseOver', 7]])
})

test('handlePointerOut', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'TitleBar.handlePointerOut'() {
      return undefined
    },
  })

  await TitleBar.handlePointerOut(1000, 1000)
  expect(mockRpc.invocations).toStrictEqual([['TitleBar.handlePointerOut', 1000, 1000]])
})

test('handleKeyEnter', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'TitleBar.handleKeyEnter'() {
      return undefined
    },
  })

  await TitleBar.handleKeyEnter()
  expect(mockRpc.invocations).toStrictEqual([['TitleBar.handleKeyEnter']])
})

test('handleKeyArrowRight sends one invocation without options', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'TitleBar.handleKeyArrowRight'() {
      return undefined
    },
  })

  await TitleBar.handleKeyArrowRight({})
  await TitleBar.handleKeyArrowRight()
  expect(mockRpc.invocations).toStrictEqual([['TitleBar.handleKeyArrowRight'], ['TitleBar.handleKeyArrowRight']])
})

test('handleKeyArrowDown repeats the command sequentially with times', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'TitleBar.handleKeyArrowDown'() {
      return undefined
    },
  })

  await TitleBar.handleKeyArrowDown({ times: 3 })
  expect(mockRpc.invocations).toStrictEqual([['TitleBar.handleKeyArrowDown'], ['TitleBar.handleKeyArrowDown'], ['TitleBar.handleKeyArrowDown']])
})

test('focusNext repeats the command with times', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'TitleBar.focusNext'() {
      return undefined
    },
  })

  await TitleBar.focusNext({ times: 2 })
  expect(mockRpc.invocations).toStrictEqual([['TitleBar.focusNext'], ['TitleBar.focusNext']])
})
