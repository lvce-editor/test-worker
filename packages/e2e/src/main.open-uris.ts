import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'main.open-uris'

export const test: Test = async ({ Editor, expect, FileSystem, Locator, Main, Workspace }) => {
  const workspaceUrl = await FileSystem.loadFixture(import.meta.resolve('../fixtures/workspace.basic'))
  await Workspace.setUri(workspaceUrl)

  await Main.openUris([`${workspaceUrl}/one.txt`, `${workspaceUrl}/two.txt`])

  const tabs = Locator('.MainTab')
  const oneTab = Locator('.MainTab .TabTitle', { hasText: 'one.txt' })
  const twoTab = Locator('.MainTab .TabTitle', { hasText: 'two.txt' })
  await expect(tabs).toHaveCount(2)
  await expect(oneTab).toBeVisible()
  await expect(twoTab).toBeVisible()
  await Editor.shouldHaveUri(`${workspaceUrl}/two.txt`)
}
