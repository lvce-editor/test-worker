import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'quick-pick.filter-commands'

export const test: Test = async ({ expect, Locator, QuickPick }) => {
  await QuickPick.open()

  await QuickPick.setValue('> About')

  const firstItem = Locator('.QuickPickItem', { nth: 0 })
  const unrelatedItem = Locator('.QuickPickItem', { hasText: 'View: Toggle Panel' })
  await expect(firstItem).toHaveText('Help: About')
  await expect(unrelatedItem).toHaveCount(0)
}
