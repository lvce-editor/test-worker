import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'layout.sidebar-visibility'

export const test: Test = async ({ expect, Layout, Locator, SideBar, Workspace }) => {
  await Workspace.openTmpDir()
  await SideBar.open('Explorer')
  const sidebar = Locator('.SideBar')
  await expect(sidebar).toBeVisible()

  await Layout.hideSideBar()
  await Layout.waitForSideBarVisible(false)
  await expect(sidebar).toBeHidden()

  await Layout.showSideBar()
  await Layout.waitForSideBarVisible(true)
  await expect(sidebar).toBeVisible()
}
