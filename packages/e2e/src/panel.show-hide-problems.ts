import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'panel.show-hide-problems'

export const test: Test = async ({ expect, Locator, Panel }) => {
  const problems = Locator('.Problems')
  await Panel.openProblems()
  await expect(problems).toBeVisible()

  await Panel.hide()

  await expect(problems).toBeHidden()
}
