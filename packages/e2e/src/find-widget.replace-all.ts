import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'find-widget.replace-all'

export const test: Test = async ({ Editor, expect, FileSystem, FindWidget, Locator, Main, Workspace }) => {
  const workspaceUrl = await Workspace.openTmpDir()
  const uri = `${workspaceUrl}/find.txt`
  await FileSystem.writeFile(uri, 'cat dog cat')
  await Main.openUri(uri)
  await Editor.openFindWidget()

  const matchCount = Locator('.FindWidgetMatchCount')
  await FindWidget.setValue('cat')
  await expect(matchCount).toHaveText('1 of 2')

  await FindWidget.toggleReplace()
  await FindWidget.setReplaceValue('fox')
  await FindWidget.replaceAll()

  await Editor.shouldHaveText('fox dog fox')
}
