import { afterEach, expect, jest, test } from '@jest/globals'
import { ExtensionManagementWorker, RendererWorker } from '@lvce-editor/rpc-registry'
import * as ConditionType from '../src/parts/ConditionType/ConditionType.ts'
import * as Wsl from '../src/parts/TestFrameWorkComponentWsl/TestFrameWorkComponentWsl.ts'

afterEach(() => {
  jest.useRealTimers()
})

test('enableExtension enables WSL and refreshes the Activity Bar', async () => {
  using _extension = ExtensionManagementWorker.registerMockRpc({
    'Extensions.enableWorkspace'() {},
  })
  using _renderer = RendererWorker.registerMockRpc({
    'ActivityBar.handleExtensionsChanged'() {},
  })

  await Wsl.enableExtension()

  expect(_extension.invocations).toStrictEqual([['Extensions.enableWorkspace', 'lvce.wsl']])
  expect(_renderer.invocations).toStrictEqual([['ActivityBar.handleExtensionsChanged']])
})

test('connect confirms the command is visible before selecting it', async () => {
  using _renderer = RendererWorker.registerMockRpc({
    'QuickPick.selectItem'() {},
    'QuickPick.setValue'() {},
    'TestFrameWork.checkSingleElementCondition'() {},
    'Viewlet.openWidget'() {},
  })

  await Wsl.connect()

  expect(_renderer.invocations).toStrictEqual([
    ['Viewlet.openWidget', 'QuickPick', 'everything'],
    ['QuickPick.setValue', '>WSL: Connect to WSL'],
    [
      'TestFrameWork.checkSingleElementCondition',
      [
        { selector: '.QuickPickItem', type: 1 },
        { text: 'WSL: Connect to WSL', type: 3 },
      ],
      ConditionType.ToBeVisible,
      {},
    ],
    ['QuickPick.selectItem', 'WSL: Connect to WSL'],
  ])
})

test('shouldHaveConnectCommand checks the command without selecting it', async () => {
  using _renderer = RendererWorker.registerMockRpc({
    'QuickPick.setValue'() {},
    'TestFrameWork.checkSingleElementCondition'() {},
    'Viewlet.openWidget'() {},
  })

  await Wsl.shouldHaveConnectCommand()

  expect(_renderer.invocations).toStrictEqual([
    ['Viewlet.openWidget', 'QuickPick', 'everything'],
    ['QuickPick.setValue', '>WSL: Connect to WSL'],
    [
      'TestFrameWork.checkSingleElementCondition',
      [
        { selector: '.QuickPickItem', type: 1 },
        { text: 'WSL: Connect to WSL', type: 3 },
      ],
      ConditionType.ToBeVisible,
      {},
    ],
  ])
})
