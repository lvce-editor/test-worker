import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'find-widget.navigate-matches'

export const test: Test = async ({ Editor, expect, FileSystem, FindWidget, Locator, Main, Workspace }) => {
  const workspaceUrl = await Workspace.openTmpDir()
  const uri = `${workspaceUrl}/find.txt`
  await FileSystem.writeFile(uri, 'alpha beta alpha')
  await Main.openUri(uri)
  await Editor.openFindWidget()

  const matchCount = Locator('.FindWidgetMatchCount')
  await FindWidget.setValue('alpha')
  await expect(matchCount).toHaveText('1 of 2')

  await FindWidget.focusNext()
  await expect(matchCount).toHaveText('2 of 2')

  await FindWidget.focusPrevious()
  await expect(matchCount).toHaveText('1 of 2')
}
