import { expect, jest, test } from '@jest/globals'
import { createMockRpc } from '@lvce-editor/rpc'
import { EditorWorker, ExtensionManagementWorker, MainAreaWorker, RendererWorker } from '@lvce-editor/rpc-registry'
import * as RendererProcess from '../src/parts/RendererProcess/RendererProcess.ts'
import * as Editor from '../src/parts/TestFrameWorkComponentEditor/TestFrameWorkComponentEditor.ts'

test('setCursor', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Editor.cursorSet'() {
      return undefined
    },
  })

  await Editor.setCursor(1, 2)
  expect(mockRpc.invocations).toStrictEqual([['Editor.cursorSet', 1, 2]])
})

test('handleFocus', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Editor.handleFocus'() {
      return undefined
    },
  })

  await Editor.handleFocus()
  expect(mockRpc.invocations).toStrictEqual([['Editor.handleFocus']])
})

test('handleBlur', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Editor.handleBlur'() {
      return undefined
    },
  })

  await Editor.handleBlur()
  expect(mockRpc.invocations).toStrictEqual([['Editor.handleBlur']])
})

test('cancelSelection', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Editor.cancelSelection'() {
      return undefined
    },
  })

  await Editor.cancelSelection()
  expect(mockRpc.invocations).toStrictEqual([['Editor.cancelSelection']])
})

test('openCompletion', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Editor.openCompletion'() {
      return undefined
    },
  })

  await Editor.openCompletion()
  expect(mockRpc.invocations).toStrictEqual([['Editor.openCompletion']])
})

test('closeCompletion', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'EditorCompletion.close'() {
      return undefined
    },
  })

  await Editor.closeCompletion()
  expect(mockRpc.invocations).toStrictEqual([['EditorCompletion.close']])
})

test('openEditorContextMenu', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Editor.handleContextMenu'() {
      return undefined
    },
  })

  await Editor.openEditorContextMenu()
  expect(mockRpc.invocations).toStrictEqual([['Editor.handleContextMenu', 0, 0]])
})

test('invokeTabCompletion', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Editor.tabCompletion'() {
      return undefined
    },
  })

  await Editor.invokeTabCompletion()
  expect(mockRpc.invocations).toStrictEqual([['Editor.tabCompletion']])
})

test('invokeBraceCompletion', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Editor.braceCompletion'() {
      return undefined
    },
  })

  await Editor.invokeBraceCompletion('text')
  expect(mockRpc.invocations).toStrictEqual([['Editor.braceCompletion', 'text']])
})

test('cursorCharacterRight', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Editor.cursorCharacterRight'() {
      return undefined
    },
  })

  await Editor.cursorCharacterRight()
  expect(mockRpc.invocations).toStrictEqual([['Editor.cursorCharacterRight']])
})

test('cursorCharacterLeft', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Editor.cursorCharacterLeft'() {
      return undefined
    },
  })

  await Editor.cursorCharacterLeft()
  expect(mockRpc.invocations).toStrictEqual([['Editor.cursorCharacterLeft']])
})

test('copyLineDown', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Editor.copyLineDown'() {
      return undefined
    },
  })

  await Editor.copyLineDown()
  expect(mockRpc.invocations).toStrictEqual([['Editor.copyLineDown']])
})

test('cursorDown', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Editor.cursorDown'() {
      return undefined
    },
  })

  await Editor.cursorDown()
  expect(mockRpc.invocations).toStrictEqual([['Editor.cursorDown']])
})

test('selectDown', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Editor.selectDown'() {
      return undefined
    },
  })

  await Editor.selectDown()
  expect(mockRpc.invocations).toStrictEqual([['Editor.selectDown']])
})

test('selectLine', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Editor.selectLine'() {
      return undefined
    },
  })

  await Editor.selectLine()
  expect(mockRpc.invocations).toStrictEqual([['Editor.selectLine']])
})

test('selectAllLeft', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Editor.selectAllLeft'() {
      return undefined
    },
  })

  await Editor.selectAllLeft()
  expect(mockRpc.invocations).toStrictEqual([['Editor.selectAllLeft']])
})

test('selectionGrow', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Editor.selectionGrow'() {
      return undefined
    },
  })

  await Editor.selectionGrow()
  expect(mockRpc.invocations).toStrictEqual([['Editor.selectionGrow']])
})

test('selectionShrink', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Editor.selectionShrink'() {
      return undefined
    },
  })

  await Editor.selectionShrink()
  expect(mockRpc.invocations).toStrictEqual([['Editor.selectionShrink']])
})

test('selectAllRight', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Editor.selectAllRight'() {
      return undefined
    },
  })

  await Editor.selectAllRight()
  expect(mockRpc.invocations).toStrictEqual([['Editor.selectAllRight']])
})

test('selectAllOccurrences', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Editor.selectAllOccurrences'() {
      return undefined
    },
  })

  await Editor.selectAllOccurrences()
  expect(mockRpc.invocations).toStrictEqual([['Editor.selectAllOccurrences']])
})

test('selectUp', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Editor.selectUp'() {
      return undefined
    },
  })

  await Editor.selectUp()
  expect(mockRpc.invocations).toStrictEqual([['Editor.selectUp']])
})

test('cursorUp', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Editor.cursorUp'() {
      return undefined
    },
  })

  await Editor.cursorUp()
  expect(mockRpc.invocations).toStrictEqual([['Editor.cursorUp']])
})

test('cursorWordLeft', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Editor.cursorWordLeft'() {
      return undefined
    },
  })

  await Editor.cursorWordLeft()
  expect(mockRpc.invocations).toStrictEqual([['Editor.cursorWordLeft']])
})

test('selectWordLeft', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Editor.selectWordLeft'() {
      return undefined
    },
  })

  await Editor.selectWordLeft()
  expect(mockRpc.invocations).toStrictEqual([['Editor.selectWordLeft']])
})

test('selectWordRight', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Editor.selectWordRight'() {
      return undefined
    },
  })

  await Editor.selectWordRight()
  expect(mockRpc.invocations).toStrictEqual([['Editor.selectWordRight']])
})

test('setText', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Editor.setText'() {
      return undefined
    },
  })

  await Editor.setText('text')
  expect(mockRpc.invocations).toStrictEqual([['Editor.setText', 'text']])
})

test('setJsonAsText', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Editor.setText'() {
      return undefined
    },
  })

  await Editor.setJsonAsText({ count: 2, enabled: true })
  expect(mockRpc.invocations).toStrictEqual([['Editor.setText', '{\n  "count": 2,\n  "enabled": true\n}\n']])
})

test('setJsonAsText rejects values that cannot be serialized', async () => {
  await expect(Editor.setJsonAsText(undefined)).rejects.toThrow('Value cannot be serialized as JSON')
})

test('deleteAll', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Editor.deleteAll'() {
      return undefined
    },
  })

  await Editor.deleteAll()
  expect(mockRpc.invocations).toStrictEqual([['Editor.deleteAll']])
})

test('selectCharacterLeft', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Editor.selectCharacterLeft'() {
      return undefined
    },
  })

  await Editor.selectCharacterLeft()
  expect(mockRpc.invocations).toStrictEqual([['Editor.selectCharacterLeft']])
})

test('selectCharacterRight', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Editor.selectCharacterRight'() {
      return undefined
    },
  })

  await Editor.selectCharacterRight()
  expect(mockRpc.invocations).toStrictEqual([['Editor.selectCharacterRight']])
})

test('deleteCharacterLeft', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Editor.deleteCharacterLeft'() {
      return undefined
    },
  })

  await Editor.deleteCharacterLeft()
  expect(mockRpc.invocations).toStrictEqual([['Editor.deleteCharacterLeft']])
})

test('deleteWordPartRight', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Editor.deleteWordPartRight'() {
      return undefined
    },
  })

  await Editor.deleteWordPartRight()
  expect(mockRpc.invocations).toStrictEqual([['Editor.deleteWordPartRight']])
})

test('deleteWordRight', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Editor.deleteWordRight'() {
      return undefined
    },
  })

  await Editor.deleteWordRight()
  expect(mockRpc.invocations).toStrictEqual([['Editor.deleteWordRight']])
})

test('deleteWordPartLeft', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Editor.deleteWordPartLeft'() {
      return undefined
    },
  })

  await Editor.deleteWordPartLeft()
  expect(mockRpc.invocations).toStrictEqual([['Editor.deleteWordPartLeft']])
})

test('deleteWordLeft', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Editor.deleteWordLeft'() {
      return undefined
    },
  })

  await Editor.deleteWordLeft()
  expect(mockRpc.invocations).toStrictEqual([['Editor.deleteWordLeft']])
})

test('deleteHorizontalRight', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Editor.deleteHorizontalRight'() {
      return undefined
    },
  })

  await Editor.deleteHorizontalRight()
  expect(mockRpc.invocations).toStrictEqual([['Editor.deleteHorizontalRight']])
})

test('deleteCharacterRight', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Editor.deleteCharacterRight'() {
      return undefined
    },
  })

  await Editor.deleteCharacterRight()
  expect(mockRpc.invocations).toStrictEqual([['Editor.deleteCharacterRight']])
})

test('cursorWordRight', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Editor.cursorWordRight'() {
      return undefined
    },
  })

  await Editor.cursorWordRight()
  expect(mockRpc.invocations).toStrictEqual([['Editor.cursorWordRight']])
})

test('goToDefinition', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Editor.goToDefinition'() {
      return undefined
    },
  })

  await Editor.goToDefinition()
  expect(mockRpc.invocations).toStrictEqual([['Editor.goToDefinition']])
})

test('openHover', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Editor.showHover2'() {
      return undefined
    },
  })

  await Editor.openHover()
  expect(mockRpc.invocations).toStrictEqual([['Editor.showHover2']])
})

test('goToTypeDefinition', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Editor.goToTypeDefinition'() {
      return undefined
    },
  })

  await Editor.goToTypeDefinition()
  expect(mockRpc.invocations).toStrictEqual([['Editor.goToTypeDefinition']])
})

test('type', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Editor.type'() {
      return undefined
    },
  })

  await Editor.type('text')
  expect(mockRpc.invocations).toStrictEqual([['Editor.type', 'text']])
})

test('findAllReferences', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'SideBar.show'() {
      return undefined
    },
  })

  await Editor.findAllReferences()
  expect(mockRpc.invocations).toStrictEqual([['SideBar.show', 'References', true]])
})

test('findAllImplementations', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'SideBar.show'() {
      return undefined
    },
  })

  await Editor.findAllImplementations()
  expect(mockRpc.invocations).toStrictEqual([['SideBar.show', 'Implementations', true]])
})

test('setSelections', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Editor.setSelections'() {
      return undefined
    },
  })

  await Editor.setSelections([])
  expect(mockRpc.invocations).toStrictEqual([['Editor.setSelections', []]])
})

test('selectNextOccurrence', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Editor.selectNextOccurrence'() {
      return undefined
    },
  })

  await Editor.selectNextOccurrence()
  expect(mockRpc.invocations).toStrictEqual([['Editor.selectNextOccurrence']])
})

test('selectPreviousOccurrence', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Editor.selectPreviousOccurrence'() {
      return undefined
    },
  })

  await Editor.selectPreviousOccurrence()
  expect(mockRpc.invocations).toStrictEqual([['Editor.selectPreviousOccurrence']])
})

test('openFindWidget', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Editor.openFind'() {
      return undefined
    },
  })

  await Editor.openFindWidget()
  expect(mockRpc.invocations).toStrictEqual([['Editor.openFind']])
})

test('setDeltaY', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Editor.setDeltaY'() {
      return undefined
    },
  })

  await Editor.setDeltaY(10)
  expect(mockRpc.invocations).toStrictEqual([['Editor.setDeltaY', 10]])
})

test('format', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Editor.format'() {
      return undefined
    },
  })

  await Editor.format()
  expect(mockRpc.invocations).toStrictEqual([['Editor.format']])
})

test('indentMore', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Editor.indentMore'() {
      return undefined
    },
  })

  await Editor.indentMore()
  expect(mockRpc.invocations).toStrictEqual([['Editor.indentMore']])
})

test('indentLess', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Editor.indentLess'() {
      return undefined
    },
  })

  await Editor.indentLess()
  expect(mockRpc.invocations).toStrictEqual([['Editor.indentLess']])
})

test('moveLineDown', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Editor.moveLineDown'() {
      return undefined
    },
  })

  await Editor.moveLineDown()
  expect(mockRpc.invocations).toStrictEqual([['Editor.moveLineDown']])
})

test('pasteText', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Editor.pasteText'() {
      return undefined
    },
  })

  await Editor.pasteText('hello')
  expect(mockRpc.invocations).toStrictEqual([['Editor.pasteText', 'hello']])
})

test('sortLinesAscending', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Editor.sortLinesAscending'() {
      return undefined
    },
  })

  await Editor.sortLinesAscending()
  expect(mockRpc.invocations).toStrictEqual([['Editor.sortLinesAscending']])
})

test('typeWithAutoClosing', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Editor.typeWithAutoClosing'() {
      return undefined
    },
  })

  await Editor.typeWithAutoClosing('(')
  expect(mockRpc.invocations).toStrictEqual([['Editor.typeWithAutoClosing', '(']])
})

test('handleTab', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Editor.handleTab'() {
      return undefined
    },
  })

  await Editor.handleTab()
  expect(mockRpc.invocations).toStrictEqual([['Editor.handleTab']])
})

test('unIndent', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Editor.unIndent'() {
      return undefined
    },
  })

  await Editor.unIndent()
  expect(mockRpc.invocations).toStrictEqual([['Editor.unIndent']])
})

test('insertLineBreak', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Editor.insertLineBreak'() {
      return undefined
    },
  })

  await Editor.insertLineBreak()
  expect(mockRpc.invocations).toStrictEqual([['Editor.insertLineBreak']])
})

test('openSourceActions', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Editor.showSourceActions2'() {
      return undefined
    },
  })

  await Editor.openSourceActions()
  expect(mockRpc.invocations).toStrictEqual([['Editor.showSourceActions2']])
})

test('sourceActionsSelectCurrent', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'EditorSourceActions.selectCurrent'() {
      return undefined
    },
  })

  await Editor.sourceActionsSelectCurrent()
  expect(mockRpc.invocations).toStrictEqual([['EditorSourceActions.selectCurrent']])
})

test('openCompletionDetails', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'EditorCompletion.openDetails'() {
      return undefined
    },
  })

  await Editor.openCompletionDetails()
  expect(mockRpc.invocations).toStrictEqual([['EditorCompletion.openDetails']])
})

test('closeCompletionDetails', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'EditorCompletion.closeDetails'() {
      return undefined
    },
  })

  await Editor.closeCompletionDetails()
  expect(mockRpc.invocations).toStrictEqual([['EditorCompletion.closeDetails']])
})

test('toggleCompletionDetails', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'EditorCompletion.toggleDetails'() {
      return undefined
    },
  })

  await Editor.toggleCompletionDetails()
  expect(mockRpc.invocations).toStrictEqual([['EditorCompletion.toggleDetails']])
})

test('organizeImports', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Editor.organizeImports'() {
      return undefined
    },
  })

  await Editor.organizeImports()
  expect(mockRpc.invocations).toStrictEqual([['Editor.organizeImports']])
})

test('addAllMissingImports', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Editor.addAllMissingImports'() {
      return undefined
    },
  })

  await Editor.addAllMissingImports()
  expect(mockRpc.invocations).toStrictEqual([['Editor.addAllMissingImports']])
})

test('sortImports', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Editor.sortImports'() {
      return undefined
    },
  })

  await Editor.sortImports()
  expect(mockRpc.invocations).toStrictEqual([['Editor.sortImports']])
})

test('toggleLineComment', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Editor.toggleLineComment'() {
      return undefined
    },
  })

  await Editor.toggleLineComment()
  expect(mockRpc.invocations).toStrictEqual([['Editor.toggleLineComment']])
})

test('toggleBlockComment', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Editor.toggleBlockComment'() {
      return undefined
    },
  })

  await Editor.toggleBlockComment()
  expect(mockRpc.invocations).toStrictEqual([['Editor.toggleBlockComment']])
})

test('selectAll', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Editor.toggleBlockComment'() {
      return undefined
    },
  })

  await Editor.selectAll()
  expect(mockRpc.invocations).toStrictEqual([['Editor.toggleBlockComment']])
})

test('openColorPicker', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Editor.openColorPicker'() {
      return undefined
    },
  })

  await Editor.openColorPicker()
  expect(mockRpc.invocations).toStrictEqual([['Editor.openColorPicker']])
})

test('openFind', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Editor.openFind2'() {
      return undefined
    },
  })

  await Editor.openFind()
  expect(mockRpc.invocations).toStrictEqual([['Editor.openFind2']])
})

test('deleteAllLeft', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Editor.deleteAllLeft'() {
      return undefined
    },
  })

  await Editor.deleteAllLeft()
  expect(mockRpc.invocations).toStrictEqual([['Editor.deleteAllLeft']])
})

test('deleteAllRight', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Editor.deleteAllRight'() {
      return undefined
    },
  })

  await Editor.deleteAllRight()
  expect(mockRpc.invocations).toStrictEqual([['Editor.deleteAllRight']])
})

test('cursorWordPartLeft', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Editor.cursorWordPartLeft'() {
      return undefined
    },
  })

  await Editor.cursorWordPartLeft()
  expect(mockRpc.invocations).toStrictEqual([['Editor.cursorWordPartLeft']])
})

test('cursorWordPartRight', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Editor.cursorWordPartRight'() {
      return undefined
    },
  })

  await Editor.cursorWordPartRight()
  expect(mockRpc.invocations).toStrictEqual([['Editor.cursorWordPartRight']])
})

test('cursorEnd', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Editor.cursorEnd'() {
      return undefined
    },
  })

  await Editor.cursorEnd()
  expect(mockRpc.invocations).toStrictEqual([['Editor.cursorEnd']])
})

test('cursorHome', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Editor.cursorHome'() {
      return undefined
    },
  })

  await Editor.cursorHome()
  expect(mockRpc.invocations).toStrictEqual([['Editor.cursorHome']])
})

test('copyLineUp', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Editor.copyLineUp'() {
      return undefined
    },
  })

  await Editor.copyLineUp()
  expect(mockRpc.invocations).toStrictEqual([['Editor.copyLineUp']])
})

test('copy', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Editor.copy'() {
      return undefined
    },
  })

  await Editor.copy()
  expect(mockRpc.invocations).toStrictEqual([['Editor.copy']])
})

test('closeColorPicker', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Editor.closeColorPicker'() {
      return undefined
    },
  })

  await Editor.closeColorPicker()
  expect(mockRpc.invocations).toStrictEqual([['Editor.closeColorPicker']])
})

test('openContextMenu', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Editor.contextMenu'() {
      return undefined
    },
  })

  await Editor.openContextMenu()
  expect(mockRpc.invocations).toStrictEqual([['Editor.contextMenu', 0, 0, 0]])
})

test('getText', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Editor.getText'() {
      return 'test text'
    },
  })

  const text = await Editor.getText()
  expect(mockRpc.invocations).toStrictEqual([['Editor.getText']])
  expect(text).toBe('test text')
})

test('getTextAsJson', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Editor.getText'() {
      return '{"enabled":true,"count":2}'
    },
  })

  await expect(Editor.getTextAsJson<{ count: number; enabled: boolean }>()).resolves.toStrictEqual({ count: 2, enabled: true })
  expect(mockRpc.invocations).toStrictEqual([['Editor.getText']])
})

test('getTextAsJson rejects invalid JSON', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Editor.getText'() {
      return '{invalid'
    },
  })

  await expect(Editor.getTextAsJson()).rejects.toThrow(SyntaxError)
  expect(mockRpc.invocations).toStrictEqual([['Editor.getText']])
})

test('getTextAsJson propagates editor errors', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Editor.getText'() {
      throw new Error('editor unavailable')
    },
  })

  await expect(Editor.getTextAsJson()).rejects.toThrow('editor unavailable')
  expect(mockRpc.invocations).toStrictEqual([['Editor.getText']])
})

test('getText - falls back to the editor registry when the direct editor is unavailable', async () => {
  RendererProcess.state.rpc = createMockRpc({
    commandMap: {
      'DirectView.getUid'() {
        throw new Error('main area direct view not found')
      },
    },
  })
  using editorRpc = EditorWorker.registerMockRpc({
    'Editor.getKeys'() {
      return ['1']
    },
    'Editor.getText'() {
      return 'fallback text'
    },
  })
  using rendererRpc = RendererWorker.registerMockRpc({
    'Editor.getText'() {
      return undefined
    },
  })

  try {
    const text = await Editor.getText()
    expect(text).toBe('fallback text')
    expect(rendererRpc.invocations).toStrictEqual([['Editor.getText']])
    expect(editorRpc.invocations).toStrictEqual([['Editor.getKeys'], ['Editor.getText', 1]])
  } finally {
    RendererProcess.state.rpc = undefined
  }
})

test('getText reads the active editor without falling back to a closing editor key', async () => {
  RendererProcess.state.rpc = createMockRpc({
    commandMap: { 'DirectView.getUid': () => 7 },
  })
  using mainAreaRpc = MainAreaWorker.registerMockRpc({
    'MainArea.getActiveEditorUid': () => 42,
  })
  using editorRpc = EditorWorker.registerMockRpc({
    // The real command dispatcher renders but does not return getter values.
    'Editor.executeViewletCommand': async () => undefined,
    'Editor.getKeys': () => ['42', '99'],
    'Editor.getText': (uid: number) => {
      if (uid === 99) {
        throw new Error('editor 99 not found')
      }
      return 'active editor content'
    },
  })

  try {
    await expect(Editor.getText()).resolves.toBe('active editor content')
    expect(mainAreaRpc.invocations).toStrictEqual([['MainArea.getActiveEditorUid', 7]])
    expect(editorRpc.invocations).toStrictEqual([['Editor.getText', 42]])
  } finally {
    RendererProcess.state.rpc = undefined
  }
})

test('rename', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Editor.rename'() {
      return undefined
    },
  })

  await Editor.rename()
  expect(mockRpc.invocations).toStrictEqual([['Editor.rename']])
})

test('showHover', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Editor.showHover2'() {
      return undefined
    },
  })

  await Editor.showHover()
  expect(mockRpc.invocations).toStrictEqual([['Editor.showHover2']])
})

test('openRename', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Editor.openRename'() {
      return undefined
    },
  })

  await Editor.openRename()
  expect(mockRpc.invocations).toStrictEqual([['Editor.openRename']])
})

test('growSelection', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Editor.selectionGrow'() {
      return undefined
    },
  })

  await Editor.growSelection()
  expect(mockRpc.invocations).toStrictEqual([['Editor.selectionGrow']])
})

test('shrinkSelection', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Editor.selectionShrink'() {
      return undefined
    },
  })

  await Editor.shrinkSelection()
  expect(mockRpc.invocations).toStrictEqual([['Editor.selectionShrink']])
})

test('executeTabCompletion', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Editor.tabCompletion'() {
      return undefined
    },
  })

  await Editor.executeTabCompletion()
  expect(mockRpc.invocations).toStrictEqual([['Editor.tabCompletion']])
})

test('rename2', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Editor.openRename'() {
      return undefined
    },
    'EditorRename.accept'() {
      return undefined
    },
    'EditorRename.handleInput'() {
      return undefined
    },
  })

  await Editor.rename2('newName')
  expect(mockRpc.invocations).toStrictEqual([['Editor.openRename'], ['EditorRename.handleInput', 'newName', 2], ['EditorRename.accept']])
})

test('getSelections', async () => {
  using mockRpc = EditorWorker.registerMockRpc({
    'Editor.getKeys'() {
      return ['1']
    },
    'Editor.getSelections'() {
      return new Uint32Array([0, 5, 10, 15])
    },
  })

  const selections = await Editor.getSelections()
  expect(mockRpc.invocations).toStrictEqual([['Editor.getKeys'], ['Editor.getSelections', 1]])
  expect(selections).toStrictEqual(new Uint32Array([0, 5, 10, 15]))
})

test('shouldHaveText - success case', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Editor.getText'() {
      return 'expected text'
    },
  })

  await Editor.shouldHaveText('expected text')
  expect(mockRpc.invocations).toStrictEqual([['Editor.getText']])
})

test('shouldHaveText - retries while the active editor is changing', async () => {
  jest.useFakeTimers()
  let invocationCount = 0
  using mockRpc = RendererWorker.registerMockRpc({
    'Editor.getText'() {
      invocationCount++
      return invocationCount === 1 ? 'previous text' : 'expected text'
    },
  })

  try {
    const assertion = Editor.shouldHaveText('expected text')
    await jest.advanceTimersByTimeAsync(50)
    await assertion
    expect(mockRpc.invocations).toStrictEqual([['Editor.getText'], ['Editor.getText']])
  } finally {
    jest.useRealTimers()
  }
})

test('shouldHaveText - throws error when text does not match', async () => {
  jest.useFakeTimers()
  using mockRpc = RendererWorker.registerMockRpc({
    'Editor.getText'() {
      return 'wrong text'
    },
  })

  try {
    const assertion = Editor.shouldHaveText('expected text')
    void assertion.catch(() => {})
    await jest.runAllTimersAsync()
    await expect(assertion).rejects.toThrow('Expected editor to have text expected text but was wrong text')
    expect(mockRpc.invocations).toHaveLength(20)
  } finally {
    jest.useRealTimers()
  }
})

test('shouldHaveText - reads from the active main area editor', async () => {
  const rendererProcessRpc = createMockRpc({
    commandMap: {
      'DirectView.getFocusedUid'() {
        throw new Error('focused direct view not found: Editor')
      },
      'DirectView.getUid'() {
        return 7
      },
    },
  })
  RendererProcess.state.rpc = rendererProcessRpc
  const mainAreaRpc = createMockRpc({
    commandMap: {
      'MainArea.getActiveEditorUid'() {
        return 42
      },
    },
  })
  Object.assign(mainAreaRpc, { dispose: async () => {} })
  MainAreaWorker.set(mainAreaRpc)
  using editorRpc = EditorWorker.registerMockRpc({
    'Editor.getText'() {
      return 'expected text'
    },
  })

  try {
    await Editor.shouldHaveText('expected text')
    expect(rendererProcessRpc.invocations).toStrictEqual([['DirectView.getUid', 'MainArea']])
    expect(mainAreaRpc.invocations).toStrictEqual([['MainArea.getActiveEditorUid', 7]])
    expect(editorRpc.invocations).toStrictEqual([['Editor.getText', 42]])
  } finally {
    RendererProcess.state.rpc = undefined
    await MainAreaWorker.dispose()
  }
})

test('shouldHaveUri - reads the active editor URI', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'GetActiveEditor.getActiveUri'() {
      return 'file:///expected.ts'
    },
  })

  await Editor.shouldHaveUri('file:///expected.ts')
  expect(mockRpc.invocations).toStrictEqual([['GetActiveEditor.getActiveUri']])
})

test('shouldHaveUri - retries while navigation changes the active editor', async () => {
  jest.useFakeTimers()
  let invocationCount = 0
  using mockRpc = RendererWorker.registerMockRpc({
    'GetActiveEditor.getActiveUri'() {
      invocationCount++
      return invocationCount === 1 ? 'file:///previous.ts' : 'file:///expected.ts'
    },
  })

  try {
    const assertion = Editor.shouldHaveUri('file:///expected.ts')
    await jest.advanceTimersByTimeAsync(50)
    await assertion
    expect(mockRpc.invocations).toStrictEqual([['GetActiveEditor.getActiveUri'], ['GetActiveEditor.getActiveUri']])
  } finally {
    jest.useRealTimers()
  }
})

test('shouldHaveUri - reports an absent or incorrect active editor', async () => {
  jest.useFakeTimers()
  using mockRpc = RendererWorker.registerMockRpc({
    'GetActiveEditor.getActiveUri'() {
      return ''
    },
  })

  try {
    const assertion = Editor.shouldHaveUri('file:///expected.ts')
    void assertion.catch(() => {})
    await jest.runAllTimersAsync()
    await expect(assertion).rejects.toThrow('Expected active editor URI to be file:///expected.ts but was ')
    expect(mockRpc.invocations).toHaveLength(20)
  } finally {
    jest.useRealTimers()
  }
})

test('shouldContainText - success case', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Editor.getText'() {
      return 'prefix expected text suffix'
    },
  })

  await Editor.shouldContainText('expected text')
  expect(mockRpc.invocations).toStrictEqual([['Editor.getText']])
})

test('shouldContainText - retries while the active editor is changing', async () => {
  jest.useFakeTimers()
  let invocationCount = 0
  using mockRpc = RendererWorker.registerMockRpc({
    'Editor.getText'() {
      invocationCount++
      return invocationCount === 1 ? 'previous text' : 'prefix expected text suffix'
    },
  })

  try {
    const assertion = Editor.shouldContainText('expected text')
    await jest.advanceTimersByTimeAsync(50)
    await assertion
    expect(mockRpc.invocations).toStrictEqual([['Editor.getText'], ['Editor.getText']])
  } finally {
    jest.useRealTimers()
  }
})

test('shouldContainText - throws error when text does not match', async () => {
  jest.useFakeTimers()
  using mockRpc = RendererWorker.registerMockRpc({
    'Editor.getText'() {
      return 'wrong text'
    },
  })

  try {
    const assertion = Editor.shouldContainText('expected text')
    void assertion.catch(() => {})
    await jest.runAllTimersAsync()
    await expect(assertion).rejects.toThrow('Expected editor to contain text expected text but was wrong text')
    expect(mockRpc.invocations).toHaveLength(20)
  } finally {
    jest.useRealTimers()
  }
})

test('shouldContainText - reads from the active main area editor', async () => {
  const rendererProcessRpc = createMockRpc({
    commandMap: {
      'DirectView.getFocusedUid'() {
        throw new Error('focused direct view not found: Editor')
      },
      'DirectView.getUid'() {
        return 7
      },
    },
  })
  RendererProcess.state.rpc = rendererProcessRpc
  const mainAreaRpc = createMockRpc({
    commandMap: {
      'MainArea.getActiveEditorUid'() {
        return 42
      },
    },
  })
  Object.assign(mainAreaRpc, { dispose: async () => {} })
  MainAreaWorker.set(mainAreaRpc)
  using editorRpc = EditorWorker.registerMockRpc({
    'Editor.getText'() {
      return 'prefix expected text suffix'
    },
  })

  try {
    await Editor.shouldContainText('expected text')
    expect(rendererProcessRpc.invocations).toStrictEqual([['DirectView.getUid', 'MainArea']])
    expect(mainAreaRpc.invocations).toStrictEqual([['MainArea.getActiveEditorUid', 7]])
    expect(editorRpc.invocations).toStrictEqual([['Editor.getText', 42]])
  } finally {
    RendererProcess.state.rpc = undefined
    await MainAreaWorker.dispose()
  }
})

test('shouldHaveTokens - success case', async () => {
  const expectedTokens = [['keyword', 'const']]
  using mockRpc = EditorWorker.registerMockRpc({
    'Editor.getKeys'() {
      return ['1']
    },
    'Editor.getTokens'() {
      return [['keyword', 'const']]
    },
  })

  await Editor.shouldHaveTokens(expectedTokens)
  expect(mockRpc.invocations).toStrictEqual([['Editor.getKeys'], ['Editor.getTokens', 1]])
})

test('shouldHaveTokens - throws error when row count does not match', async () => {
  using mockRpc = EditorWorker.registerMockRpc({
    'Editor.getKeys'() {
      return ['1']
    },
    'Editor.getTokens'() {
      return [['keyword', 'const']]
    },
  })

  await expect(Editor.shouldHaveTokens([])).rejects.toThrow('Expected editor to have tokens [] but was [["keyword","const"]]')
  expect(mockRpc.invocations).toStrictEqual([['Editor.getKeys'], ['Editor.getTokens', 1]])
})

test('shouldHaveTokens - throws error when row length does not match', async () => {
  using mockRpc = EditorWorker.registerMockRpc({
    'Editor.getKeys'() {
      return ['1']
    },
    'Editor.getTokens'() {
      return [['keyword', 'const']]
    },
  })

  await expect(Editor.shouldHaveTokens([['keyword']])).rejects.toThrow('Expected editor to have tokens [["keyword"]] but was [["keyword","const"]]')
  expect(mockRpc.invocations).toStrictEqual([['Editor.getKeys'], ['Editor.getTokens', 1]])
})

test('shouldHaveTokens - throws error when token value does not match', async () => {
  using mockRpc = EditorWorker.registerMockRpc({
    'Editor.getKeys'() {
      return ['1']
    },
    'Editor.getTokens'() {
      return [['keyword', 'const']]
    },
  })

  await expect(Editor.shouldHaveTokens([['keyword', 'let']])).rejects.toThrow(
    'Expected editor to have tokens [["keyword","let"]] but was [["keyword","const"]]',
  )
  expect(mockRpc.invocations).toStrictEqual([['Editor.getKeys'], ['Editor.getTokens', 1]])
})

test('shouldHaveSelections - success case', async () => {
  using mockRpc = EditorWorker.registerMockRpc({
    'Editor.getKeys'() {
      return ['1']
    },
    'Editor.getSelections'() {
      return new Uint32Array([0, 5, 10, 15])
    },
  })

  const expectedSelections = new Uint32Array([0, 5, 10, 15])
  await Editor.shouldHaveSelections(expectedSelections)
  expect(mockRpc.invocations).toStrictEqual([['Editor.getKeys'], ['Editor.getSelections', 1]])
})

test('shouldHaveSelections - throws error when selections do not match', async () => {
  using mockRpc = EditorWorker.registerMockRpc({
    'Editor.getKeys'() {
      return ['1']
    },
    'Editor.getSelections'() {
      return new Uint32Array([0, 5, 10, 15])
    },
  })

  const expectedSelections = new Uint32Array([1, 6, 11, 16])
  await expect(Editor.shouldHaveSelections(expectedSelections)).rejects.toThrow('Expected editor to have selections')
  expect(mockRpc.invocations).toStrictEqual([['Editor.getKeys'], ['Editor.getSelections', 1]])
})

test('undo', async () => {
  using mockRpc = EditorWorker.registerMockRpc({
    'Editor.undo'() {
      return undefined
    },
  })

  await Editor.undo()
  expect(mockRpc.invocations).toStrictEqual([['Editor.undo']])
})

test('redo', async () => {
  using mockRpc = EditorWorker.registerMockRpc({
    'Editor.redo'() {
      return undefined
    },
  })

  await Editor.redo()
  expect(mockRpc.invocations).toStrictEqual([['Editor.redo']])
})

test('shouldHaveDiagnostics - success case', async () => {
  const expectedDiagnostics = [
    {
      columnIndex: 0,
      endColumnIndex: 5,
      endRowIndex: 0,
      message: 'Syntax error',
      rowIndex: 0,
      type: 'error' as const,
    },
  ]

  using mockRpc = EditorWorker.registerMockRpc({
    'Editor.getDiagnostics'() {
      return expectedDiagnostics
    },
    'Editor.getKeys'() {
      return ['1']
    },
  })

  await Editor.shouldHaveDiagnostics(expectedDiagnostics)
  expect(mockRpc.invocations).toStrictEqual([['Editor.getKeys'], ['Editor.getDiagnostics', 1]])
})

test('shouldHaveDiagnostics - throws error when diagnostics do not match', async () => {
  const actualDiagnostics = [
    {
      columnIndex: 0,
      endColumnIndex: 5,
      endRowIndex: 0,
      message: 'Syntax error',
      rowIndex: 0,
      type: 'error' as const,
    },
  ]

  const expectedDiagnostics = [
    {
      columnIndex: 1,
      endColumnIndex: 6,
      endRowIndex: 1,
      message: 'Different error',
      rowIndex: 1,
      type: 'warning' as const,
    },
  ]

  using mockRpc = EditorWorker.registerMockRpc({
    'Editor.getDiagnostics'() {
      return actualDiagnostics
    },
    'Editor.getKeys'() {
      return ['1']
    },
  })

  await expect(Editor.shouldHaveDiagnostics(expectedDiagnostics)).rejects.toThrow('Expected editor to have diagnostics')
  expect(mockRpc.invocations).toStrictEqual([['Editor.getKeys'], ['Editor.getDiagnostics', 1]])
})

test('shouldHaveDiagnosticProviderResult - success case', async () => {
  const expectedDiagnostics = [
    {
      columnIndex: 6,
      endColumnIndex: 11,
      endRowIndex: 0,
      message: 'isolated diagnostic result',
      rowIndex: 0,
      source: 'isolated',
      type: 'error' as const,
    },
  ]

  using editorRpc = EditorWorker.registerMockRpc({
    'Editor.getLanguageId'() {
      return 'javascript'
    },
    'Editor.getText'() {
      return 'const value = 1'
    },
    'Editor.getUri'() {
      return 'file:///test.js'
    },
  })
  using extensionManagementRpc = ExtensionManagementWorker.registerMockRpc({
    'Extensions.executeDiagnosticProvider'() {
      return expectedDiagnostics
    },
  })

  await Editor.shouldHaveDiagnosticProviderResult(expectedDiagnostics)
  expect(editorRpc.invocations).toStrictEqual([
    ['Editor.getLanguageId', 1],
    ['Editor.getText', 1],
    ['Editor.getUri', 1],
  ])
  expect(extensionManagementRpc.invocations).toStrictEqual([
    ['Extensions.executeDiagnosticProvider', { documentId: 1, languageId: 'javascript', text: 'const value = 1', uri: 'file:///test.js' }],
  ])
})

test('shouldHaveDiagnosticProviderResult - custom editor id', async () => {
  const expectedDiagnostics = [
    {
      columnIndex: 6,
      endColumnIndex: 11,
      endRowIndex: 0,
      message: 'isolated diagnostic result',
      rowIndex: 0,
      source: 'isolated',
      type: 'error' as const,
    },
  ]

  using editorRpc = EditorWorker.registerMockRpc({
    'Editor.getLanguageId'() {
      return 'javascript'
    },
    'Editor.getText'() {
      return 'const value = 1'
    },
    'Editor.getUri'() {
      return 'file:///test.js'
    },
  })
  using extensionManagementRpc = ExtensionManagementWorker.registerMockRpc({
    'Extensions.executeDiagnosticProvider'() {
      return expectedDiagnostics
    },
  })

  await Editor.shouldHaveDiagnosticProviderResult(expectedDiagnostics, 2)
  expect(editorRpc.invocations).toStrictEqual([
    ['Editor.getLanguageId', 2],
    ['Editor.getText', 2],
    ['Editor.getUri', 2],
  ])
  expect(extensionManagementRpc.invocations).toStrictEqual([
    ['Extensions.executeDiagnosticProvider', { documentId: 2, languageId: 'javascript', text: 'const value = 1', uri: 'file:///test.js' }],
  ])
})

test('shouldHaveDiagnosticProviderResult - throws error when diagnostics do not match', async () => {
  const actualDiagnostics = [
    {
      columnIndex: 6,
      endColumnIndex: 11,
      endRowIndex: 0,
      message: 'isolated diagnostic result',
      rowIndex: 0,
      source: 'actual',
      type: 'error' as const,
    },
  ]
  const expectedDiagnostics = [
    {
      columnIndex: 6,
      endColumnIndex: 11,
      endRowIndex: 0,
      message: 'isolated diagnostic result',
      rowIndex: 0,
      source: 'expected',
      type: 'error' as const,
    },
  ]

  using editorRpc = EditorWorker.registerMockRpc({
    'Editor.getLanguageId'() {
      return 'javascript'
    },
    'Editor.getText'() {
      return 'const value = 1'
    },
    'Editor.getUri'() {
      return 'file:///test.js'
    },
  })
  using extensionManagementRpc = ExtensionManagementWorker.registerMockRpc({
    'Extensions.executeDiagnosticProvider'() {
      return actualDiagnostics
    },
  })

  await expect(Editor.shouldHaveDiagnosticProviderResult(expectedDiagnostics)).rejects.toThrow('Expected diagnostic provider result')
  expect(editorRpc.invocations).toStrictEqual([
    ['Editor.getLanguageId', 1],
    ['Editor.getText', 1],
    ['Editor.getUri', 1],
  ])
  expect(extensionManagementRpc.invocations).toStrictEqual([
    ['Extensions.executeDiagnosticProvider', { documentId: 1, languageId: 'javascript', text: 'const value = 1', uri: 'file:///test.js' }],
  ])
})

test('enableCompletionsOnType', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Preferences.update'() {
      return undefined
    },
  })

  await Editor.enableCompletionsOnType()
  expect(mockRpc.invocations).toStrictEqual([['Preferences.update', { 'editor.completionsOnType': true }]])
})

test('disableCompletionsOnType', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Preferences.update'() {
      return undefined
    },
  })

  await Editor.disableCompletionsOnType()
  expect(mockRpc.invocations).toStrictEqual([['Preferences.update', { 'editor.completionsOnType': false }]])
})

test('enableDiagnostics', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Preferences.update'() {
      return undefined
    },
  })

  await Editor.enableDiagnostics()
  expect(mockRpc.invocations).toStrictEqual([['Preferences.update', { 'editor.diagnostics': true }]])
})

test('disableDiagnostics', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Preferences.update'() {
      return undefined
    },
  })

  await Editor.disableDiagnostics()
  expect(mockRpc.invocations).toStrictEqual([['Preferences.update', { 'editor.diagnostics': false }]])
})

// Note: getSelections, shouldHaveSelections, undo, and redo functions use EditorWorker
// which requires complex RPC setup. These are tested indirectly through integration tests.
