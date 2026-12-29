import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'find-widget.whole-word'

export const test: Test = async ({ Editor, expect, FileSystem, FindWidget, Locator, Main, Workspace }) => {
  const workspaceUrl = await Workspace.openTmpDir()
  const uri = `${workspaceUrl}/whole-word.txt`
  await FileSystem.writeFile(uri, 'alpha alphabet')
  await Main.openUri(uri)
  await Editor.openFindWidget()

  const matchCount = Locator('.FindWidgetMatchCount')
  await FindWidget.setValue('alpha')
  await expect(matchCount).toHaveText('1 of 2')

  await FindWidget.toggleMatchWholeWord()

  await expect(matchCount).toHaveText('1 of 1')
}
