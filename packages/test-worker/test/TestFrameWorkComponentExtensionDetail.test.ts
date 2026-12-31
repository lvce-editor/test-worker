import { expect, test } from '@jest/globals'
import { ExtensionManagementWorker, RendererWorker } from '@lvce-editor/rpc-registry'
import * as ExtensionDetail from '../src/parts/TestFrameWorkComponentExtensionDetail/TestFrameWorkComponentExtensionDetail.ts'

test('handleClickCategory', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'ExtensionDetail.handleClickCategory'() {
      return undefined
    },
  })
  await ExtensionDetail.handleClickCategory('cat')
  expect(mockRpc.invocations).toStrictEqual([['ExtensionDetail.handleClickCategory', 'cat']])
})

test('handleClickEnable/Disable/SetColorTheme', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'ExtensionDetail.handleClickDisable'() {
      return undefined
    },
    'ExtensionDetail.handleClickEnable'() {
      return undefined
    },
    'ExtensionDetail.handleClickSetColorTheme'() {
      return undefined
    },
  })
  await ExtensionDetail.handleClickEnable()
  await ExtensionDetail.handleClickDisable()
  await ExtensionDetail.handleClickSetColorTheme()
  expect(mockRpc.invocations).toStrictEqual([
    ['ExtensionDetail.handleClickEnable'],
    ['ExtensionDetail.handleClickDisable'],
    ['ExtensionDetail.handleClickSetColorTheme'],
  ])
})

test('selectFeature and selectTab', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'ExtensionDetail.selectFeature'() {
      return undefined
    },
    'ExtensionDetail.selectTab'() {
      return undefined
    },
  })
  await ExtensionDetail.selectFeature('feat')
  await ExtensionDetail.selectTab('tab')
  expect(mockRpc.invocations).toStrictEqual([
    ['ExtensionDetail.selectFeature', 'feat'],
    ['ExtensionDetail.selectTab', 'tab'],
  ])
})

test('selectDetails/Features/Changelog', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'ExtensionDetail.selectTab'() {
      return undefined
    },
  })
  await ExtensionDetail.selectDetails()
  await ExtensionDetail.selectFeatures()
  await ExtensionDetail.selectChangelog()
  expect(mockRpc.invocations).toStrictEqual([
    ['ExtensionDetail.selectTab', 'Details'],
    ['ExtensionDetail.selectTab', 'Features'],
    ['ExtensionDetail.selectTab', 'Changelog'],
  ])
})

test('open opens uri', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Main.openUri'() {
      return undefined
    },
  })
  await ExtensionDetail.open('my.ext')
  expect(mockRpc.invocations).toStrictEqual([['Main.openUri', 'extension-detail://my.ext']])
})

test('openFeature and openThemes/Commands/WebViews/RuntimeStatus/JsonValidation/Settings', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'ExtensionDetail.handleFeaturesClick'() {
      return undefined
    },
  })
  await ExtensionDetail.openFeature('FeatureX')
  await ExtensionDetail.openThemes()
  await ExtensionDetail.openCommands()
  await ExtensionDetail.openWebViews()
  await ExtensionDetail.openRuntimeStatus()
  await ExtensionDetail.openJsonValidation()
  await ExtensionDetail.openSettings()
  expect(mockRpc.invocations).toStrictEqual([
    ['ExtensionDetail.handleFeaturesClick', 'FeatureX'],
    ['ExtensionDetail.handleFeaturesClick', 'Theme'],
    ['ExtensionDetail.handleFeaturesClick', 'Commands'],
    ['ExtensionDetail.handleFeaturesClick', 'WebView'],
    ['ExtensionDetail.handleFeaturesClick', 'RuntimeStatus'],
    ['ExtensionDetail.handleFeaturesClick', 'JsonValidation'],
    ['ExtensionDetail.handleFeaturesClick', 'Settings'],
  ])
})

test('handleScroll', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'ExtensionDetail.handleScroll'() {
      return undefined
    },
  })
  await ExtensionDetail.handleScroll(123)
  expect(mockRpc.invocations).toStrictEqual([['ExtensionDetail.handleScroll', 123]])
})

test('handleReadmeContextMenu', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'ExtensionDetail.handleReadmeContextMenu'() {
      return undefined
    },
  })
  await ExtensionDetail.handleReadmeContextMenu(100, 200, 'nodeName', 'https://example.com')
  expect(mockRpc.invocations).toStrictEqual([['ExtensionDetail.handleReadmeContextMenu', 100, 200, 'nodeName', 'https://example.com']])
})

test('copyReadmeLink', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'ExtensionDetail.copyReadmeLink'() {
      return undefined
    },
  })
  await ExtensionDetail.copyReadmeLink('https://example.com/link')
  expect(mockRpc.invocations).toStrictEqual([['ExtensionDetail.copyReadmeLink', 'https://example.com/link']])
})

test('focusNextTab and focusPreviousTab', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'ExtensionDetail.focusNextTab'() {
      return undefined
    },
    'ExtensionDetail.focusPreviousTab'() {
      return undefined
    },
  })
  await ExtensionDetail.focusNextTab()
  await ExtensionDetail.focusPreviousTab()
  expect(mockRpc.invocations).toStrictEqual([['ExtensionDetail.focusNextTab'], ['ExtensionDetail.focusPreviousTab']])
})

test('handleClickUninstall', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'ExtensionDetail.handleClickUninstall'() {
      return undefined
    },
  })
  await ExtensionDetail.handleClickUninstall()
  expect(mockRpc.invocations).toStrictEqual([['ExtensionDetail.handleClickUninstall']])
})

test('handleImageContextMenu', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'ExtensionDetail.handleImageContextMenu'() {
      return undefined
    },
  })
  await ExtensionDetail.handleImageContextMenu(100, 200)
  expect(mockRpc.invocations).toStrictEqual([['ExtensionDetail.handleImageContextMenu', 100, 200]])
})

test('handleMarkdownImageError', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'ExtensionDetail.handleMarkdownImageError'() {
      return undefined
    },
  })
  await ExtensionDetail.handleMarkdownImageError('./not-found.png')
  expect(mockRpc.invocations).toStrictEqual([['ExtensionDetail.handleMarkdownImageError', './not-found.png']])
})

test('hideSizeLink', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'ExtensionDetail.hideSizeLink'() {
      return undefined
    },
  })
  await ExtensionDetail.hideSizeLink()
  expect(mockRpc.invocations).toStrictEqual([['ExtensionDetail.hideSizeLink']])
})

test('handleTabFocus', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'ExtensionDetail.handleTabFocus'() {
      return undefined
    },
  })
  await ExtensionDetail.handleTabFocus('Details')
  expect(mockRpc.invocations).toStrictEqual([['ExtensionDetail.handleTabFocus', 'Details']])
})

test('handleClickSettings', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'ExtensionDetail.handleClickSettings'() {
      return undefined
    },
  })
  await ExtensionDetail.handleClickSettings(100, 200)
  expect(mockRpc.invocations).toStrictEqual([['ExtensionDetail.handleClickSettings', 100, 200]])
})

test('mockGithubApi', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'ExtensionDetail.mockGithubApi'() {
      return undefined
    },
  })
  const options = {
    body: [{ name: 'Version 1.0.0' }],
    type: 'success',
  } as const
  await ExtensionDetail.mockGithubApi(options)
  expect(mockRpc.invocations).toStrictEqual([['ExtensionDetail.mockGithubApi', options]])
})

test('createGithubRelease', () => {
  expect(ExtensionDetail.createGithubRelease({ name: 'Version 2.0.0' })).toStrictEqual({
    body: 'Fixed an important bug.',
    html_url: 'https://github.com/test-owner/test-repository/releases/tag/v1.0.0',
    name: 'Version 2.0.0',
    published_at: '2026-01-02T03:04:05Z',
    tag_name: 'v1.0.0',
  })
})

test('openGithubChangelog', async () => {
  using mockExtensionManagementRpc = ExtensionManagementWorker.registerMockRpc({
    'Extensions.addWebExtension'() {
      return undefined
    },
  })
  using mockRpc = RendererWorker.registerMockRpc({
    'ExtensionDetail.mockGithubApi'() {
      return undefined
    },
    'ExtensionDetail.selectTab'() {
      return undefined
    },
    'ExtensionMeta.addWebExtension'() {
      return undefined
    },
    'Main.openUri'() {
      return undefined
    },
  })
  const options = {
    body: [],
    type: 'success',
  } as const

  await ExtensionDetail.openGithubChangelog('file:///extension', 'test.extension', options)

  expect(mockExtensionManagementRpc.invocations).toStrictEqual([['Extensions.addWebExtension', 'file:///extension']])
  expect(mockRpc.invocations).toStrictEqual([
    ['ExtensionMeta.addWebExtension', 'file:///extension'],
    ['Main.openUri', 'extension-detail://test.extension'],
    ['ExtensionDetail.mockGithubApi', options],
    ['ExtensionDetail.selectTab', 'Changelog'],
  ])
})

test('openGithubChangelog - removes the extension when opening it fails', async () => {
  using mockExtensionManagementRpc = ExtensionManagementWorker.registerMockRpc({
    'Extensions.addWebExtension'() {},
  })
  using mockRpc = RendererWorker.registerMockRpc({
    'ExtensionMeta.addWebExtension'() {},
    'ExtensionMeta.removeWebExtension'() {},
    'Main.openUri'() {
      throw new Error('open failed')
    },
  })

  await expect(ExtensionDetail.openGithubChangelog('file:///extension', 'test.extension', { type: 'success' })).rejects.toThrow('open failed')

  expect(mockExtensionManagementRpc.invocations).toHaveLength(1)
  expect(mockRpc.invocations.at(-1)).toStrictEqual(['ExtensionMeta.removeWebExtension', 'file:///extension'])
})

test('handleChangelogContextMenu', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'ExtensionDetail.handleChangelogContextMenu'() {
      return undefined
    },
  })
  await ExtensionDetail.handleChangelogContextMenu(17, 23, 'https://example.com')
  expect(mockRpc.invocations).toStrictEqual([['ExtensionDetail.handleChangelogContextMenu', 17, 23, 'https://example.com']])
})

test('handleAdditionalDetailsContextMenu', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'ExtensionDetail.handleAdditionalDetailsContextMenu'() {
      return undefined
    },
  })
  await ExtensionDetail.handleAdditionalDetailsContextMenu(10, 20, 'A', 'https://example.com/repository')
  expect(mockRpc.invocations).toStrictEqual([['ExtensionDetail.handleAdditionalDetailsContextMenu', 10, 20, 'A', 'https://example.com/repository']])
})

test('copyExtensionId and copyExtensionInfo', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'ExtensionDetail.copyExtensionId'() {
      return undefined
    },
    'ExtensionDetail.copyExtensionInfo'() {
      return undefined
    },
  })
  await ExtensionDetail.copyExtensionId()
  await ExtensionDetail.copyExtensionInfo()
  expect(mockRpc.invocations).toStrictEqual([['ExtensionDetail.copyExtensionId'], ['ExtensionDetail.copyExtensionInfo']])
})

test('handleClickScrollToTop and handleIconError', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'ExtensionDetail.handleClickScrollToTop'() {
      return undefined
    },
    'ExtensionDetail.handleIconError'() {
      return undefined
    },
  })
  await ExtensionDetail.handleClickScrollToTop()
  await ExtensionDetail.handleIconError()
  expect(mockRpc.invocations).toStrictEqual([['ExtensionDetail.handleClickScrollToTop'], ['ExtensionDetail.handleIconError']])
})

test('handleExtensionsChanged', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'ExtensionDetail.handleExtensionsChanged'() {
      return undefined
    },
  })
  await ExtensionDetail.handleExtensionsChanged()
  expect(mockRpc.invocations).toStrictEqual([['ExtensionDetail.handleExtensionsChanged']])
})

test('resetGithubApiMock', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'ExtensionDetail.resetGithubApiMock'() {
      return undefined
    },
  })
  await ExtensionDetail.resetGithubApiMock()
  expect(mockRpc.invocations).toStrictEqual([['ExtensionDetail.resetGithubApiMock']])
})
