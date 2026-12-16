import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'layout.resize'

export const test: Test = async ({ expect, ExtensionDetail, Layout, Locator }) => {
  await Layout.resize(1200, 720)
  await ExtensionDetail.open('builtin.theme-atom-one-dark')
  const aside = Locator('.ExtensionDetail .Aside')
  await expect(aside).toBeVisible()

  await Layout.resize(600, 720)
  await expect(aside).toHaveCount(0)

  await Layout.resize(1200, 720)
  await expect(aside).toBeVisible()
}
