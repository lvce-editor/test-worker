import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'search.replace-all'

export const test: Test = async ({ Dialog, expect, FileSystem, Locator, Search, SideBar, Workspace }) => {
  const workspaceUrl = await Workspace.openTmpDir()
  const uri = `${workspaceUrl}/replace-all.txt`
  await FileSystem.writeFile(uri, 'alpha beta\n')
  await SideBar.open('Search')
  const status = Locator('.Search').locator('[role="status"]')

  await Search.setValue('alpha')
  await expect(status).toHaveText('1 result in 1 file')
  await Search.toggleReplace()
  await Search.setReplaceValue('omega')

  await Dialog.mockConfirm(() => true)
  await Search.replaceAll()

  await FileSystem.shouldHaveFile(uri, 'omega beta\n')
}
