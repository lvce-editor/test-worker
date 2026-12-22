import { expect, test } from '@jest/globals'
import { ExtensionManagementWorker, RendererWorker } from '@lvce-editor/rpc-registry'
import * as Extension from '../src/parts/TestFrameWorkComponentExtension/TestFrameWorkComponentExtension.ts'

test('addWebExtension', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'ExtensionMeta.addWebExtension'() {
      return undefined
    },
  })
  using mockExtensionManagementRpc = ExtensionManagementWorker.registerMockRpc({
    'Extensions.addWebExtension'() {
      return undefined
    },
  })

  await Extension.addWebExtension('extensions/web')

  expect(mockRpc.invocations).toStrictEqual([['ExtensionMeta.addWebExtension', 'extensions/web']])
  expect(mockExtensionManagementRpc.invocations).toStrictEqual([['Extensions.addWebExtension', 'extensions/web']])
})

test('addNodeExtension', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'ExtensionMeta.addNodeExtension'() {
      return undefined
    },
  })

  await Extension.addNodeExtension('extensions/node')

  expect(mockRpc.invocations).toStrictEqual([['ExtensionMeta.addNodeExtension', 'extensions/node']])
})

test('executeFormattingProvider', async () => {
  using mockExtensionManagementRpc = ExtensionManagementWorker.registerMockRpc({
    'Extensions.executeFormattingProvider'() {
      return [{ endOffset: 13, inserted: 'const value = 1', startOffset: 0 }]
    },
  })

  const textDocument = {
    languageId: 'javascript',
    text: 'const value=1',
    uri: '/test.js',
  }

  await expect(Extension.executeFormattingProvider(textDocument)).resolves.toStrictEqual([
    { endOffset: 13, inserted: 'const value = 1', startOffset: 0 },
  ])

  expect(mockExtensionManagementRpc.invocations).toStrictEqual([['Extensions.executeFormattingProvider', textDocument]])
})

test('executeCompletionProvider', async () => {
  using mockExtensionManagementRpc = ExtensionManagementWorker.registerMockRpc({
    'Extensions.executeCompletionProvider'() {
      return [{ label: 'console' }]
    },
  })

  const textDocument = {
    languageId: 'javascript',
    text: 'con',
    uri: '/test.js',
  }

  await expect(Extension.executeCompletionProvider(textDocument, 3)).resolves.toStrictEqual([{ label: 'console' }])

  expect(mockExtensionManagementRpc.invocations).toStrictEqual([['Extensions.executeCompletionProvider', textDocument, 3]])
})

test('enableWorkspace', async () => {
  using mockExtensionManagementRpc = ExtensionManagementWorker.registerMockRpc({
    'Extensions.enableWorkspace'() {
      return undefined
    },
  })

  await Extension.enableWorkspace('test.extension')

  expect(mockExtensionManagementRpc.invocations).toStrictEqual([['Extensions.enableWorkspace', 'test.extension']])
})

test('disableWorkspace', async () => {
  using mockExtensionManagementRpc = ExtensionManagementWorker.registerMockRpc({
    'Extensions.disableWorkspace'() {
      return undefined
    },
  })

  await Extension.disableWorkspace('test.extension')

  expect(mockExtensionManagementRpc.invocations).toStrictEqual([['Extensions.disableWorkspace', 'test.extension']])
})

test('activateByEvent', async () => {
  using mockRpc = ExtensionManagementWorker.registerMockRpc({
    'Extensions.activateByEvent'() {
      return undefined
    },
  })

  await Extension.activateByEvent('onCommand:test.run', '/asset', 2)

  expect(mockRpc.invocations).toStrictEqual([['Extensions.activateByEvent', 'onCommand:test.run', '/asset', 2]])
})
