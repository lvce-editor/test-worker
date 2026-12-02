import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'settings-view.search-input'

export const test: Test = async ({ expect, Locator, SettingsView }) => {
  await SettingsView.show()
  const settings = Locator('.Viewlet.Settings')
  await expect(settings).toBeVisible()

  await SettingsView.handleInput('font size')

  const searchInput = settings.locator('.SettingsSearchInput')
  await expect(searchInput).toHaveValue('font size')
}
