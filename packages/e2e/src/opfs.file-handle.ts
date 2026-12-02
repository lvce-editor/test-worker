import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'opfs.file-handle'

export const test: Test = async ({ OriginPrivateFileSystem, Randomization }) => {
  await using fileSystem = await OriginPrivateFileSystem.create()
  const name = `${Randomization.getRandomUUID()}.txt`
  // eslint-disable-next-line e2e/require-awaited-opfs-cleanup -- The page object removes files when disposed by await using.
  const handle = await fileSystem.getFileHandle(name, { create: true })
  const writer = await handle.createWritable()
  try {
    await writer.write('test-worker OPFS content')
  } finally {
    await writer.close()
  }

  const reopened = await fileSystem.getFileHandle(name)
  const file = await reopened.getFile()
  if ((await file.text()) !== 'test-worker OPFS content') {
    throw new Error('Expected the reopened file to contain the written text')
  }
}
