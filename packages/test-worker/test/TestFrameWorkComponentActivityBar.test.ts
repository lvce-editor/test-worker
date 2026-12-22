import { expect, test } from '@jest/globals'
import { RendererWorker } from '@lvce-editor/rpc-registry'
import * as ActivityBar from '../src/parts/TestFrameWorkComponentActivityBar/TestFrameworkComponentActivityBar.ts'

test('focus', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'ActivityBar.focus'() {
      return undefined
    },
  })

  await ActivityBar.focus()
  expect(mockRpc.invocations).toStrictEqual([['ActivityBar.focus']])
})

test('toggleActivityBarItem', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'ActivityBar.toggleActivityBarItem'() {
      return undefined
    },
  })

  await ActivityBar.toggleActivityBarItem('explorer')
  expect(mockRpc.invocations).toStrictEqual([['ActivityBar.toggleActivityBarItem', 'explorer']])
})

test('setUserLoginState', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'ActivityBar.setUserLoginState'() {
      return undefined
    },
  })

  await ActivityBar.setUserLoginState('logging in')
  expect(mockRpc.invocations).toStrictEqual([['ActivityBar.setUserLoginState', 'logging in']])
})

test('setUserLoginState with user info', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'ActivityBar.setUserLoginState'() {
      return undefined
    },
  })

  await ActivityBar.setUserLoginState('logged in', { provider: 'GitHub', userName: 'Test User' })
  expect(mockRpc.invocations).toStrictEqual([['ActivityBar.setUserLoginState', 'logged in', { provider: 'GitHub', userName: 'Test User' }]])
})

test('focusFirst', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'ActivityBar.focusFirst'() {
      return undefined
    },
  })

  await ActivityBar.focusFirst()
  expect(mockRpc.invocations).toStrictEqual([['ActivityBar.focusFirst']])
})

test('setAccountEnabled', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'ActivityBar.setAccountEnabled'() {
      return undefined
    },
  })

  await ActivityBar.setAccountEnabled(true)
  expect(mockRpc.invocations).toStrictEqual([['ActivityBar.setAccountEnabled', true]])
})

test('focusLast', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'ActivityBar.focusLast'() {
      return undefined
    },
  })

  await ActivityBar.focusLast()
  expect(mockRpc.invocations).toStrictEqual([['ActivityBar.focusLast']])
})

test('focusNext', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'ActivityBar.focusNext'() {
      return undefined
    },
  })

  await ActivityBar.focusNext()
  expect(mockRpc.invocations).toStrictEqual([['ActivityBar.focusNext']])
})

test('focusPrevious', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'ActivityBar.focusPrevious'() {
      return undefined
    },
  })

  await ActivityBar.focusPrevious()
  expect(mockRpc.invocations).toStrictEqual([['ActivityBar.focusPrevious']])
})

test('handleClick', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'ActivityBar.handleClick'() {
      return undefined
    },
  })

  await ActivityBar.handleClick()
  expect(mockRpc.invocations).toStrictEqual([['ActivityBar.handleClick', 0, -1000, -1000, '']])
})

test('handleClickIndex', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'ActivityBar.handleClickIndex'() {
      return undefined
    },
  })

  await ActivityBar.handleClickIndex()
  expect(mockRpc.invocations).toStrictEqual([['ActivityBar.handleClickIndex', 0, 1, 0, 0]])
})

test('handleSideBarHidden', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'ActivityBar.handleSideBarHidden'() {
      return undefined
    },
  })

  await ActivityBar.handleSideBarHidden()
  expect(mockRpc.invocations).toStrictEqual([['ActivityBar.handleSideBarHidden']])
})

test('handleContextMenu', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'ActivityBar.handleContextMenu'() {
      return undefined
    },
  })

  await ActivityBar.handleContextMenu(300, 0, 100, 200)
  expect(mockRpc.invocations).toStrictEqual([['ActivityBar.handleContextMenu', 300, 0, 100, 200]])
})

test('handleExtensionsChanged', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'ActivityBar.handleExtensionsChanged'() {
      return undefined
    },
  })

  await ActivityBar.handleExtensionsChanged()
  expect(mockRpc.invocations).toStrictEqual([['ActivityBar.handleExtensionsChanged']])
})

test('handleBadgeCountChange', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'ActivityBar.handleBadgeCountChange'() {
      return undefined
    },
  })

  await ActivityBar.handleBadgeCountChange()
  expect(mockRpc.invocations).toStrictEqual([['ActivityBar.handleBadgeCountChange', {}]])
})

test('handleSettingsChanged', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'ActivityBar.handleSettingsChanged'() {
      return undefined
    },
  })

  await ActivityBar.handleSettingsChanged()
  expect(mockRpc.invocations).toStrictEqual([['ActivityBar.handleSettingsChanged']])
})

test('setUpdateState', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'ActivityBar.handleUpdateStateChange'() {
      return undefined
    },
  })

  await ActivityBar.setUpdateState({
    progress: 1,
    state: 2,
  })
  expect(mockRpc.invocations).toStrictEqual([
    [
      'ActivityBar.handleUpdateStateChange',
      {
        progress: 1,
        state: 2,
      },
    ],
  ])
})

test('selectCurrent', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'ActivityBar.selectCurrent'() {
      return undefined
    },
  })

  await ActivityBar.selectCurrent()
  expect(mockRpc.invocations).toStrictEqual([['ActivityBar.selectCurrent']])
})

test('handleClickSettings', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'ActivityBar.handleClickSettings'() {
      return undefined
    },
  })

  await ActivityBar.handleClickSettings(100, 200)
  expect(mockRpc.invocations).toStrictEqual([['ActivityBar.handleClickSettings', 100, 200]])
})

test('handleClickAccount', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'ActivityBar.handleClickAccount'() {
      return undefined
    },
  })

  await ActivityBar.handleClickAccount(100, 200)
  expect(mockRpc.invocations).toStrictEqual([['ActivityBar.handleClickAccount', 100, 200]])
})

test('handleClickAdditionalViews', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'ActivityBar.handleClickAdditionalViews'() {
      return undefined
    },
  })

  await ActivityBar.handleClickAdditionalViews(300, 300)
  expect(mockRpc.invocations).toStrictEqual([['ActivityBar.handleClickAdditionalViews', 300, 300]])
})

test('resize', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'ActivityBar.resize'() {
      return undefined
    },
  })

  await ActivityBar.resize({
    height: 100,
    width: 50,
    x: 10,
    y: 20,
  })
  expect(mockRpc.invocations).toStrictEqual([
    [
      'ActivityBar.resize',
      {
        height: 100,
        width: 50,
        x: 10,
        y: 20,
      },
    ],
  ])
})
