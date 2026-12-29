import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'explorer.copy-relative-path'

export const test: Test = async ({ ClipBoard, Explorer, FileSystem, SideBar, Workspace }) => {
  const workspaceUrl = await Workspace.openTmpDir()
  await FileSystem.writeFile(`${workspaceUrl}/relative.txt`, 'content\n')
  await SideBar.open('Explorer')
  await ClipBoard.enableMemoryClipBoard()
  await Explorer.focusFirst()

  await Explorer.copyRelativePath()

  await ClipBoard.shouldHaveText('relative.txt')
}
