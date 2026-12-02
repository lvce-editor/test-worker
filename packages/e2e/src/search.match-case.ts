import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'search.match-case'

export const test: Test = async ({ expect, FileSystem, Locator, Search, Workspace }) => {
  const workspaceUrl = await Workspace.openTmpDir()
  await FileSystem.writeFile(`${workspaceUrl}/sample.txt`, 'Orange\norange\nORANGE\n')
  await Search.show()
  const status = Locator('.Search').locator('[role="status"]')

  await Search.setValue('orange')
  await expect(status).toHaveText('3 results in 1 file')

  await Search.toggleMatchCase()

  await expect(status).toHaveText('1 result in 1 file')
}
