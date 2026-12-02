import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'opfs.dispose-directory'

export const test: Test = async ({ FileSystem, OriginPrivateFileSystem, Randomization }) => {
  const directoryName = Randomization.getRandomUUID()
  {
    await using fileSystem = await OriginPrivateFileSystem.create()
    // eslint-disable-next-line e2e/require-awaited-opfs-cleanup -- The assertion below verifies disposal removed the directory.
    const directory = await fileSystem.getDirectoryHandle(directoryName, { create: true })
    // eslint-disable-next-line e2e/require-awaited-opfs-cleanup -- The page object must recursively remove the directory and its contents.
    await directory.getFileHandle('nested.txt', { create: true })
  }

  const root = await FileSystem.getOpfsRoot()
  try {
    await root.getDirectoryHandle(directoryName)
  } catch (error) {
    if (error instanceof DOMException && error.name === 'NotFoundError') {
      return
    }
    throw error
  }
  throw new Error('Expected disposal to remove the directory and its nested file')
}
