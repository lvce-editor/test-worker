import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'search.clear-results'

export const test: Test = async ({ expect, FileSystem, Locator, Search, Workspace }) => {
  const workspaceUrl = await Workspace.openTmpDir()
  await FileSystem.writeFile(`${workspaceUrl}/sample.txt`, 'search token')
  await Search.show()
  const search = Locator('.Search')
  const status = search.locator('[role="status"]')
  const input = search.locator('textarea[name="SearchValue"]')

  await Search.setValue('search token')
  await expect(status).toHaveText('1 result in 1 file')
  await expect(input).toHaveValue('search token')

  await Search.clearSearchResults()

  await expect(input).toHaveValue('')
  await expect(status).toHaveText('')
}
