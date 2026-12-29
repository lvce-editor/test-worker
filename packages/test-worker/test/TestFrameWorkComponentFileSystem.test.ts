import { expect, test, jest } from '@jest/globals'
import { DirentType, PlatformType } from '@lvce-editor/constants'
import { RendererWorker } from '@lvce-editor/rpc-registry'
import * as FileSystem from '../src/parts/TestFrameWorkComponentFileSystem/TestFrameWorkComponentFileSystem.ts'

test('writeFile', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'FileSystem.writeFile'() {
      return undefined
    },
  })

  await FileSystem.writeFile('memfs:///file.txt', 'content')

  expect(mockRpc.invocations).toStrictEqual([['FileSystem.writeFile', 'memfs:///file.txt', 'content']])
})

test('writeJson', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'FileSystem.writeFile'() {
      return undefined
    },
  })

  await FileSystem.writeJson('memfs:///data.json', { a: 1 })

  const expected = '{\n  "a": 1\n}\n'
  expect(mockRpc.invocations).toStrictEqual([['FileSystem.writeFile', 'memfs:///data.json', expected]])
})

test('readFile', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'FileSystem.readFile'() {
      return 'content'
    },
  })

  const content: string = await FileSystem.readFile('memfs:///file.txt')
  expect(content).toBe('content')
  expect(mockRpc.invocations).toStrictEqual([['FileSystem.readFile', 'memfs:///file.txt']])
})

test('addFileHandle', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'FileSystem.addFileHandle'() {
      return undefined
    },
  })

  const file = new File(['content'], 'test.txt', { type: 'text/plain' })
  await FileSystem.addFileHandle(file)

  expect(mockRpc.invocations).toStrictEqual([['FileSystem.addFileHandle', file]])
})

test('registerFileHandle', async () => {
  const fileHandle = {
    kind: 'file',
    name: 'test.txt',
  } as FileSystemFileHandle
  using mockRpc = RendererWorker.registerMockRpc({
    'FileSystemHandle.addFileHandle'() {
      return 42
    },
  })

  const id = await FileSystem.registerFileHandle(fileHandle)

  expect(id).toBe(42)
  expect(mockRpc.invocations).toStrictEqual([['FileSystemHandle.addFileHandle', fileHandle]])
})

test('getDirectoryHandle', async () => {
  const directoryHandle = {
    kind: 'directory',
    name: 'folder',
  } as FileSystemDirectoryHandle
  using mockRpc = RendererWorker.registerMockRpc({
    'FileSystemHandle.getDirectoryHandle'() {
      return directoryHandle
    },
  })

  const result = await FileSystem.getDirectoryHandle('/tmp/folder')

  expect(result).toBe(directoryHandle)
  expect(mockRpc.invocations).toStrictEqual([['FileSystemHandle.getDirectoryHandle', '/tmp/folder']])
})

test('removeFileHandle', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'FileSystemHandle.removeFileHandle'() {
      return undefined
    },
  })

  await FileSystem.removeFileHandle(42)

  expect(mockRpc.invocations).toStrictEqual([['FileSystemHandle.removeFileHandle', 42]])
})

test('mkdir', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'FileSystem.mkdir'() {
      return undefined
    },
  })

  await FileSystem.mkdir('memfs:///dir')
  expect(mockRpc.invocations).toStrictEqual([['FileSystem.mkdir', 'memfs:///dir']])
})

test('remove', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'FileSystem.remove'() {
      return undefined
    },
  })

  await FileSystem.remove('memfs:///file.txt')
  expect(mockRpc.invocations).toStrictEqual([['FileSystem.remove', 'memfs:///file.txt']])
})

test('deleteFile', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'FileSystem.deleteFile'() {
      return undefined
    },
  })

  await FileSystem.deleteFile('memfs:///test.txt')

  expect(mockRpc.invocations).toStrictEqual([['FileSystem.deleteFile', 'memfs:///test.txt']])
})

test('rename', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'FileSystem.rename'() {
      return undefined
    },
  })

  await FileSystem.rename('memfs:///before.txt', 'memfs:///after.txt')

  expect(mockRpc.invocations).toStrictEqual([['FileSystem.rename', 'memfs:///before.txt', 'memfs:///after.txt']])
})

test('setProviderError', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'FileSystemProvider.setError'() {
      return undefined
    },
  })

  await FileSystem.setProviderError(true)

  expect(mockRpc.invocations).toStrictEqual([['FileSystemProvider.setError', true]])
})

test('setProviderInvalidData', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'FileSystemProvider.setInvalidData'() {
      return undefined
    },
  })

  await FileSystem.setProviderInvalidData(true)

  expect(mockRpc.invocations).toStrictEqual([['FileSystemProvider.setInvalidData', true]])
})

test('setReadOnly', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'FileSystem.setReadOnly'() {
      return undefined
    },
  })

  await FileSystem.setReadOnly('memfs:///test', true)

  expect(mockRpc.invocations).toStrictEqual([['FileSystem.setReadOnly', 'memfs:///test', true]])
})

test('symlink', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'FileSystem.symlink'() {
      return undefined
    },
  })

  await FileSystem.symlink('memfs:///target', 'memfs:///link')

  expect(mockRpc.invocations).toStrictEqual([['FileSystem.symlink', 'memfs:///target', 'memfs:///link']])
})

test('setFiles', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'FileSystem.writeFile'() {
      return undefined
    },
  })

  const files = [
    { content: 'content1', uri: 'memfs:///file1.txt' },
    { content: 'content2', uri: 'memfs:///file2.txt' },
  ]
  await FileSystem.setFiles(files)

  expect(mockRpc.invocations).toStrictEqual([
    ['FileSystem.writeFile', 'memfs:///file1.txt', 'content1'],
    ['FileSystem.writeFile', 'memfs:///file2.txt', 'content2'],
  ])
})

test('writeFiles writes files in parallel', async () => {
  const { promise: firstWritePromise, resolve: resolveFirstWrite } = Promise.withResolvers<void>()
  let isFirstWrite = true

  using mockRpc = RendererWorker.registerMockRpc({
    'FileSystem.writeFile'() {
      if (isFirstWrite) {
        isFirstWrite = false
        return firstWritePromise
      }
      return undefined
    },
  })

  const files = [
    { content: 'content1', uri: 'memfs:///file1.txt' },
    { content: 'content2', uri: 'memfs:///file2.txt' },
  ]

  const resultPromise = FileSystem.writeFiles(files)

  expect(mockRpc.invocations).toStrictEqual([
    ['FileSystem.writeFile', 'memfs:///file1.txt', 'content1'],
    ['FileSystem.writeFile', 'memfs:///file2.txt', 'content2'],
  ])

  resolveFirstWrite()

  await expect(resultPromise).resolves.toBeUndefined()
})

test('getTmpDir: memfs default', async () => {
  using mockRpc = RendererWorker.registerMockRpc({})

  const tmpDir: string = await FileSystem.getTmpDir()
  expect(tmpDir).toBe('memfs:///workspace')
  expect(mockRpc.invocations).toStrictEqual([])
})

test('getTmpDir: file scheme', async () => {
  const dateNowMock = jest.spyOn(Date, 'now').mockReturnValue(123)
  using mockRpc = RendererWorker.registerMockRpc({
    'FileSystem.mkdir'() {
      return undefined
    },
    'PlatformPaths.getTmpDir'() {
      return '/tmp'
    },
  })

  const tmpDir: string = await FileSystem.getTmpDir({ scheme: 'file' })
  expect(tmpDir).toBe('file:///tmp/test-123')
  expect(mockRpc.invocations).toStrictEqual([['PlatformPaths.getTmpDir'], ['FileSystem.mkdir', 'file:///tmp/test-123']])
  dateNowMock.mockRestore()
})

test('getTmpDir: file scheme keeps existing file protocol', async () => {
  const dateNowMock = jest.spyOn(Date, 'now').mockReturnValue(123)
  using mockRpc = RendererWorker.registerMockRpc({
    'FileSystem.mkdir'() {
      return undefined
    },
    'PlatformPaths.getTmpDir'() {
      return 'file:///tmp'
    },
  })

  const tmpDir: string = await FileSystem.getTmpDir({ scheme: 'file' })
  expect(tmpDir).toBe('file:///tmp/test-123')
  expect(mockRpc.invocations).toStrictEqual([['PlatformPaths.getTmpDir'], ['FileSystem.mkdir', 'file:///tmp/test-123']])
  dateNowMock.mockRestore()
})

test('getTmpDir: file scheme normalizes a windows path', async () => {
  const dateNowMock = jest.spyOn(Date, 'now').mockReturnValue(123)
  using mockRpc = RendererWorker.registerMockRpc({
    'FileSystem.mkdir'() {
      return undefined
    },
    'PlatformPaths.getTmpDir'() {
      return String.raw`C:\Users\test\AppData\Local\Temp`
    },
  })

  const tmpDir: string = await FileSystem.getTmpDir({ scheme: 'file' })
  expect(tmpDir).toBe('file:///C:/Users/test/AppData/Local/Temp/test-123')
  expect(mockRpc.invocations).toStrictEqual([['PlatformPaths.getTmpDir'], ['FileSystem.mkdir', 'file:///C:/Users/test/AppData/Local/Temp/test-123']])
  dateNowMock.mockRestore()
})

test('getTmpDir: default scheme uses platform tmp dir', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'PlatformPaths.getTmpDir'() {
      return '/tmp/fallback'
    },
  })

  const tmpDir: string = await FileSystem.getTmpDir({ scheme: 'vscode-test' })
  expect(tmpDir).toBe('/tmp/fallback')
  expect(mockRpc.invocations).toStrictEqual([['PlatformPaths.getTmpDir']])
})

test('getOpfsRoot', async () => {
  const mockDirectory = {
    async getFileHandle(): Promise<never> {
      throw new Error('should not be called')
    },
  }

  Object.defineProperty(globalThis, 'navigator', {
    value: {
      storage: {
        async getDirectory(): Promise<typeof mockDirectory> {
          return mockDirectory
        },
      },
    },
    writable: true,
  })

  const root = await FileSystem.getOpfsRoot()

  expect(root).toBe(mockDirectory)
})

test('chmod', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'FileSystem.chmod'() {
      return undefined
    },
  })

  await FileSystem.chmod('file:///bin', '755')
  expect(mockRpc.invocations).toStrictEqual([['FileSystem.chmod', 'file:///bin', '755']])
})

test('readDir', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'FileSystem.readDirWithFileTypes'() {
      return undefined
    },
  })

  await FileSystem.readDir('memfs:///dir')
  expect(mockRpc.invocations).toStrictEqual([['FileSystem.readDirWithFileTypes', 'memfs:///dir']])
})

test('shouldHaveFolder', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'FileSystem.readDirWithFileTypes'() {
      return [{ name: 'dir', type: DirentType.Directory }]
    },
  })

  await FileSystem.shouldHaveFolder('memfs:///dir')
  expect(mockRpc.invocations).toStrictEqual([['FileSystem.readDirWithFileTypes', 'memfs:///']])
})

test('shouldHaveFolder throws when folder does not exist', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'FileSystem.readDirWithFileTypes'() {
      return []
    },
  })

  await expect(FileSystem.shouldHaveFolder('memfs:///dir')).rejects.toThrow('expected filesystem to have folder "memfs:///dir" but it was not found')
  expect(mockRpc.invocations).toStrictEqual([['FileSystem.readDirWithFileTypes', 'memfs:///']])
})

test('shouldHaveFolder throws when entry is not a directory', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'FileSystem.readDirWithFileTypes'() {
      return [{ name: 'dir', type: DirentType.File }]
    },
  })

  await expect(FileSystem.shouldHaveFolder('memfs:///dir')).rejects.toThrow(
    `expected filesystem entry "memfs:///dir" to be a folder but it was type ${DirentType.File}`,
  )
  expect(mockRpc.invocations).toStrictEqual([['FileSystem.readDirWithFileTypes', 'memfs:///']])
})

test('shouldHaveFile', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'FileSystem.readDirWithFileTypes'() {
      return [{ name: 'file.txt', type: DirentType.File }]
    },
    'FileSystem.readFile'() {
      return 'content'
    },
  })

  await FileSystem.shouldHaveFile('memfs:///file.txt', 'content')
  expect(mockRpc.invocations).toStrictEqual([
    ['FileSystem.readDirWithFileTypes', 'memfs:///'],
    ['FileSystem.readFile', 'memfs:///file.txt'],
  ])
})

test('shouldHaveFile throws when file does not exist', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'FileSystem.readDirWithFileTypes'() {
      return []
    },
  })

  await expect(FileSystem.shouldHaveFile('memfs:///file.txt', 'content')).rejects.toThrow(
    'expected filesystem to have file "memfs:///file.txt" but it was not found',
  )
  expect(mockRpc.invocations).toStrictEqual([['FileSystem.readDirWithFileTypes', 'memfs:///']])
})

test('shouldHaveFile throws when file content does not match', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'FileSystem.readDirWithFileTypes'() {
      return [{ name: 'file.txt', type: DirentType.File }]
    },
    'FileSystem.readFile'() {
      return 'actual'
    },
  })

  await expect(FileSystem.shouldHaveFile('memfs:///file.txt', 'expected')).rejects.toThrow(
    'expected file "memfs:///file.txt" to have content "expected" but got "actual"',
  )
  expect(mockRpc.invocations).toStrictEqual([
    ['FileSystem.readDirWithFileTypes', 'memfs:///'],
    ['FileSystem.readFile', 'memfs:///file.txt'],
  ])
})

test('shouldHaveFile throws when entry is not a file', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'FileSystem.readDirWithFileTypes'() {
      return [{ name: 'file.txt', type: DirentType.Directory }]
    },
  })

  await expect(FileSystem.shouldHaveFile('memfs:///file.txt', 'content')).rejects.toThrow(
    `expected filesystem entry "memfs:///file.txt" to be a file but it was type ${DirentType.Directory}`,
  )
  expect(mockRpc.invocations).toStrictEqual([['FileSystem.readDirWithFileTypes', 'memfs:///']])
})

test('shouldHaveFiles passes when all files match', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'FileSystem.readDirWithFileTypes'() {
      return [
        { name: 'file1.txt', type: DirentType.File },
        { name: 'file2.txt', type: DirentType.File },
      ]
    },
    'FileSystem.readFile'(uri: string) {
      return uri === 'memfs:///file1.txt' ? 'content1' : 'content2'
    },
  })

  await FileSystem.shouldHaveFiles([
    { content: 'content1', uri: 'memfs:///file1.txt' },
    { content: 'content2', uri: 'memfs:///file2.txt' },
  ])
  expect(mockRpc.invocations).toStrictEqual([
    ['FileSystem.readDirWithFileTypes', 'memfs:///'],
    ['FileSystem.readDirWithFileTypes', 'memfs:///'],
    ['FileSystem.readFile', 'memfs:///file1.txt'],
    ['FileSystem.readFile', 'memfs:///file2.txt'],
  ])
})

test('shouldHaveFiles throws when a file does not exist', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'FileSystem.readDirWithFileTypes'(uri: string) {
      return uri === 'memfs:///' ? [{ name: 'file1.txt', type: DirentType.File }] : []
    },
    'FileSystem.readFile'() {
      return 'content1'
    },
  })

  await expect(
    FileSystem.shouldHaveFiles([
      { content: 'content1', uri: 'memfs:///file1.txt' },
      { content: 'content2', uri: 'memfs:///file2.txt' },
    ]),
  ).rejects.toThrow('expected filesystem to have file "memfs:///file2.txt" but it was not found')
  expect(mockRpc.invocations).toContainEqual(['FileSystem.readDirWithFileTypes', 'memfs:///'])
})

test('shouldHaveFiles throws when file content does not match', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'FileSystem.readDirWithFileTypes'() {
      return [
        { name: 'file1.txt', type: DirentType.File },
        { name: 'file2.txt', type: DirentType.File },
      ]
    },
    'FileSystem.readFile'(uri: string) {
      return uri === 'memfs:///file1.txt' ? 'content1' : 'actual'
    },
  })

  await expect(
    FileSystem.shouldHaveFiles([
      { content: 'content1', uri: 'memfs:///file1.txt' },
      { content: 'expected', uri: 'memfs:///file2.txt' },
    ]),
  ).rejects.toThrow('expected file "memfs:///file2.txt" to have content "expected" but got "actual"')
  expect(mockRpc.invocations).toContainEqual(['FileSystem.readFile', 'memfs:///file2.txt'])
})

test('shouldHaveFiles checks files in parallel', async () => {
  const { promise: firstReadDirPromise, resolve: resolveFirstReadDir } = Promise.withResolvers<readonly unknown[]>()
  let isFirstReadDir = true

  using mockRpc = RendererWorker.registerMockRpc({
    'FileSystem.readDirWithFileTypes'() {
      if (isFirstReadDir) {
        isFirstReadDir = false
        return firstReadDirPromise
      }
      return Promise.resolve([{ name: 'file2.txt', type: DirentType.File }])
    },
    'FileSystem.readFile'() {
      return 'content2'
    },
  })

  const resultPromise = FileSystem.shouldHaveFiles([
    { content: 'content1', uri: 'memfs:///file1.txt' },
    { content: 'content2', uri: 'memfs:///file2.txt' },
  ])

  expect(mockRpc.invocations).toStrictEqual([
    ['FileSystem.readDirWithFileTypes', 'memfs:///'],
    ['FileSystem.readDirWithFileTypes', 'memfs:///'],
  ])

  resolveFirstReadDir([{ name: 'file1.txt', type: DirentType.File }])

  await expect(resultPromise).rejects.toThrow('expected file "memfs:///file1.txt" to have content "content1" but got "content2"')
})

test('createExecutable', async () => {
  const dateNowMock = jest.spyOn(Date, 'now').mockReturnValue(123)
  using mockRpc = RendererWorker.registerMockRpc({
    'FileSystem.chmod'() {
      return undefined
    },
    'FileSystem.mkdir'() {
      return undefined
    },
    'FileSystem.writeFile'() {
      return undefined
    },
    'PlatformPaths.getNodePath'() {
      return '/usr/bin/node'
    },
    'PlatformPaths.getTmpDir'() {
      return '/tmp'
    },
  })

  const path: string = await FileSystem.createExecutable("console.log('hi')")

  expect(path).toBe('file:///tmp/test-123/git')
  expect(mockRpc.invocations).toStrictEqual([
    ['PlatformPaths.getTmpDir'],
    ['FileSystem.mkdir', 'file:///tmp/test-123'],
    ['PlatformPaths.getNodePath'],
    ['FileSystem.writeFile', 'file:///tmp/test-123/git', "#!/usr/bin/node\n  console.log('hi')"],
    ['FileSystem.chmod', 'file:///tmp/test-123/git', '755'],
  ])
  dateNowMock.mockRestore()
})

test('createExecutableFrom', async () => {
  const dateNowMock = jest.spyOn(Date, 'now').mockReturnValue(123)
  using mockRpc = RendererWorker.registerMockRpc({
    'Ajax.getText'() {
      return "console.log('ok')"
    },
    'FileSystem.chmod'() {
      return undefined
    },
    'FileSystem.mkdir'() {
      return undefined
    },
    'FileSystem.writeFile'() {
      return undefined
    },
    'PlatformPaths.getNodePath'() {
      return '/usr/bin/node'
    },
    'PlatformPaths.getTestPath'() {
      return '/tests'
    },
    'PlatformPaths.getTmpDir'() {
      return '/tmp'
    },
  })

  const path: string = await FileSystem.createExecutableFrom('fixtures/script.js')
  expect(path).toBe('file:///tmp/test-123/git')
  expect(mockRpc.invocations).toStrictEqual([
    ['PlatformPaths.getTestPath'],
    ['Ajax.getText', '/tests/fixtures/script.js'],
    ['PlatformPaths.getTmpDir'],
    ['FileSystem.mkdir', 'file:///tmp/test-123'],
    ['PlatformPaths.getNodePath'],
    ['FileSystem.writeFile', 'file:///tmp/test-123/git', "#!/usr/bin/node\n  console.log('ok')"],
    ['FileSystem.chmod', 'file:///tmp/test-123/git', '755'],
  ])
  dateNowMock.mockRestore()
})

test('createDroppedFileHandle', async () => {
  const mockFile = new File(['test content'], 'dropped-file.txt', { type: 'text/plain' })
  const mockFileHandle = {
    async getFile(): Promise<File> {
      return mockFile
    },
  }
  const mockDirectory = {
    async getFileHandle(): Promise<typeof mockFileHandle> {
      return mockFileHandle
    },
  }

  // Mock navigator.storage.getDirectory
  Object.defineProperty(globalThis, 'navigator', {
    value: {
      storage: {
        async getDirectory(): Promise<typeof mockDirectory> {
          return mockDirectory
        },
      },
    },
    writable: true,
  })

  // Mock the RPC call using registerMockRpc
  using mockRpc = RendererWorker.registerMockRpc({
    'FileSystemHandle.addFileHandle'() {
      return 123
    },
  })

  const result = await FileSystem.createDroppedFileHandle()

  expect(result).toStrictEqual({
    file: mockFile,
    id: 123,
  })
  expect(mockRpc.invocations).toStrictEqual([['FileSystemHandle.addFileHandle', mockFileHandle]])
})

test('loadFixture throws when url is not a string', async () => {
  await expect(FileSystem.loadFixture(PlatformType.Web, undefined as unknown as Parameters<typeof FileSystem.loadFixture>[1])).rejects.toThrow(
    new TypeError('fixture url must be of type string'),
  )
})

test('loadFixture uses web file map on web platform', async () => {
  jest.resetModules()
  const getFileMapWeb = jest.fn(async (_url: string) => ({ 'memfs:///file.txt': 'web-content' }))
  const getFileMapNode = jest.fn(async (_url: string) => ({ 'memfs:///file.txt': 'node-content' }))
  const loadFixtureToMemFs = jest.fn(async (_fileMap: Record<string, string>) => 'memfs:///workspace/web-fixture')

  jest.unstable_mockModule('../src/parts/GetFileMapWeb/GetFileMapWeb.ts', () => ({
    getFileMapWeb,
  }))
  jest.unstable_mockModule('../src/parts/GetFileMapNode/GetFileMapNode.ts', () => ({
    getFileMapNode,
  }))
  jest.unstable_mockModule('../src/parts/LoadFixtureToMemFs/LoadFixtureToMemFs.ts', () => ({
    loadFixtureToMemFs,
  }))

  const fileSystemModule = await import('../src/parts/TestFrameWorkComponentFileSystem/TestFrameWorkComponentFileSystem.ts')
  const result = await fileSystemModule.loadFixture(PlatformType.Web, 'fixtures/sample')

  expect(result).toBe('memfs:///workspace/web-fixture')
  expect(getFileMapWeb).toHaveBeenCalledWith('fixtures/sample')
  expect(getFileMapNode).not.toHaveBeenCalled()
  expect(loadFixtureToMemFs).toHaveBeenCalledWith({ 'memfs:///file.txt': 'web-content' })
})

test('loadFixture uses node file map on non-web platform', async () => {
  jest.resetModules()
  const getFileMapWeb = jest.fn(async (_url: string) => ({ 'memfs:///file.txt': 'web-content' }))
  const getFileMapNode = jest.fn(async (_url: string) => ({ 'memfs:///file.txt': 'node-content' }))
  const loadFixtureToMemFs = jest.fn(async (_fileMap: Record<string, string>) => 'memfs:///workspace/node-fixture')

  jest.unstable_mockModule('../src/parts/GetFileMapWeb/GetFileMapWeb.ts', () => ({
    getFileMapWeb,
  }))
  jest.unstable_mockModule('../src/parts/GetFileMapNode/GetFileMapNode.ts', () => ({
    getFileMapNode,
  }))
  jest.unstable_mockModule('../src/parts/LoadFixtureToMemFs/LoadFixtureToMemFs.ts', () => ({
    loadFixtureToMemFs,
  }))

  const fileSystemModule = await import('../src/parts/TestFrameWorkComponentFileSystem/TestFrameWorkComponentFileSystem.ts')
  const result = await fileSystemModule.loadFixture(PlatformType.Remote, 'fixtures/sample')

  expect(result).toBe('memfs:///workspace/node-fixture')
  expect(getFileMapNode).toHaveBeenCalledWith('fixtures/sample')
  expect(getFileMapWeb).not.toHaveBeenCalled()
  expect(loadFixtureToMemFs).toHaveBeenCalledWith({ 'memfs:///file.txt': 'node-content' })
})

test('loadFixture - invalid url', async () => {
  const url = undefined
  await expect(FileSystem.loadFixture(PlatformType.Remote, url as unknown as string)).rejects.toThrow(new Error(`fixture url must be of type string`))
})
