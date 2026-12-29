import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'side-bar.hide'

export const test: Test = async ({ expect, Locator, SideBar, Workspace }) => {
  await Workspace.openTmpDir()
  await SideBar.open('Explorer')
  const sidebar = Locator('.SideBar')
  await expect(sidebar).toBeVisible()

  await SideBar.hide()

  await expect(sidebar).toBeHidden()
}
