import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'keybindings.open'

// Requires the integrated keybindings view in the editor fixture.
export const skip = 1

export const test: Test = async ({ expect, KeyBindingsEditor, Locator }) => {
  // arrange

  // act
  await KeyBindingsEditor.open()

  // assert
  const keyBindingsView = Locator('.Viewlet.KeyBindings')
  await expect(keyBindingsView).toBeVisible()
}
