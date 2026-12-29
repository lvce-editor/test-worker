import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'layout.get-sidebar-visible'

export const test: Test = async ({ expect, Layout, Locator, SideBar, Workspace }) => {
  await Workspace.openTmpDir()
  await SideBar.open('Explorer')
  const sidebar = Locator('.SideBar')
  await expect(sidebar).toBeVisible()

  if ((await Layout.getSideBarVisible()) !== true) {
    throw new Error('expected side bar to be visible after opening the Explorer')
  }

  await Layout.hideSideBar()
  await Layout.waitForSideBarVisible(false)

  if ((await Layout.getSideBarVisible()) !== false) {
    throw new Error('expected side bar to be hidden after hideSideBar')
  }
}
