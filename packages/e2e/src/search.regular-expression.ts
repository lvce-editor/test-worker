import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'search.regular-expression'

export const test: Test = async ({ expect, FileSystem, Locator, Search, Workspace }) => {
  const workspaceUrl = await Workspace.openTmpDir()
  await FileSystem.writeFile(`${workspaceUrl}/sample.txt`, 'item-12\nitem-no\nitem-4\n')
  await Search.show()
  const status = Locator('.Search').locator('[role="status"]')

  await Search.toggleUseRegularExpression()
  await Search.setValue('item-[0-9]+')

  await expect(status).toHaveText('2 results in 1 file')
}
