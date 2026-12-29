import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'find-widget.replace'

export const test: Test = async ({ Editor, FileSystem, FindWidget, Main, Workspace }) => {
  const workspaceUrl = await Workspace.openTmpDir()
  const uri = `${workspaceUrl}/replace-one.txt`
  await FileSystem.writeFile(uri, 'alpha beta alpha')
  await Main.openUri(uri)
  await Editor.openFindWidget()

  await FindWidget.setValue('alpha')
  await FindWidget.toggleReplace()
  await FindWidget.setReplaceValue('gamma')
  await FindWidget.replace()

  await Editor.shouldHaveText('gamma beta alpha')
}
