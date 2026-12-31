import type { DisposableMockRpc } from '@lvce-editor/rpc-registry'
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

interface ExtensionMocks extends Disposable {
  readonly rendererWorker: DisposableMockRpc
}

const createExtensionMocks = (overrides: Readonly<Record<string, () => unknown>> = {}): ExtensionMocks => {
  const rendererWorker = RendererWorker.registerMockRpc({
    'ExtensionMeta.addWebExtension'() {},
    'ExtensionMeta.removeWebExtension'() {},
    ...overrides,
  })
  const extensionManagementWorker = ExtensionManagementWorker.registerMockRpc({
    'Extensions.addWebExtension'() {},
  })
  return {
    rendererWorker,
    [Symbol.dispose](): void {
      rendererWorker[Symbol.dispose]()
      extensionManagementWorker[Symbol.dispose]()
    },
  }
}

const failAfterAdding = async (): Promise<void> => {
  await using _extension = await Extension.addWebExtension('extensions/web')
  throw new Error('test failed')
}

const added = ['ExtensionMeta.addWebExtension', 'extensions/web']
const removed = ['ExtensionMeta.removeWebExtension', 'extensions/web']

test('addWebExtension - removes the extension at the end of the scope', async () => {
  using mocks = createExtensionMocks()
  {
    await using _extension = await Extension.addWebExtension('extensions/web')
    expect(mocks.rendererWorker.invocations).toStrictEqual([added])
  }
  expect(mocks.rendererWorker.invocations).toStrictEqual([added, removed])
})

test('addWebExtension - removes the extension when the test fails', async () => {
  using mocks = createExtensionMocks()
  await expect(failAfterAdding()).rejects.toThrow('test failed')
  expect(mocks.rendererWorker.invocations).toStrictEqual([added, removed])
})

test('addWebExtension - removes the extension once when disposed twice', async () => {
  using mocks = createExtensionMocks()
  const extension = await Extension.addWebExtension('extensions/web')
  await Promise.all([extension[Symbol.asyncDispose](), extension[Symbol.asyncDispose]()])
  await extension[Symbol.asyncDispose]()
  expect(mocks.rendererWorker.invocations).toStrictEqual([added, removed])
})

test('addWebExtension - removes the extension when adding it fails halfway', async () => {
  using mocks = createExtensionMocks({
    'ExtensionMeta.addWebExtension'() {
      throw new Error('add failed')
    },
    'ExtensionMeta.removeWebExtension'() {
      throw new Error('remove failed')
    },
  })
  await expect(Extension.addWebExtension('extensions/web')).rejects.toThrow('add failed')
  expect(mocks.rendererWorker.invocations).toStrictEqual([added, removed])
})

test('addNodeExtension - returns a disposable extension', async () => {
  using mocks = createExtensionMocks({
    'ExtensionMeta.addNodeExtension'() {
      return undefined
    },
  })
  const extension = await Extension.addNodeExtension('extensions/web')
  await extension[Symbol.asyncDispose]()
  expect(mocks.rendererWorker.invocations).toStrictEqual([['ExtensionMeta.addNodeExtension', 'extensions/web'], removed])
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
