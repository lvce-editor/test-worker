import { EditorWorker, ExtensionManagementWorker, RendererWorker } from '@lvce-editor/rpc-registry'
import type { Diagnostic } from '../Diagnostic/Diagnostic.ts'
import * as ActiveEditorWorker from '../ActiveEditorWorker/ActiveEditorWorker.ts'
import { areDiagnosticsEqual } from '../AreDiagnosticsEqual/AreDiagnosticsEqual.ts'
import { areSelectionsEqual } from '../AreSelectionsEqual/AreSelectionsEqual.ts'
import { areTokensEqual, type TokenRow } from '../AreTokensEqual/AreTokensEqual.ts'
import { getEditorKey } from '../GetEditorKey/GetEditorKey.ts'
import * as InputSource from '../InputSource/InputSource.ts'
import * as Settings from '../TestFrameWorkComponentSettings/TestFrameWorkComponentSettings.ts'

export type { TokenRow } from '../AreTokensEqual/AreTokensEqual.ts'

const editorTextReadAttempts = 20
const editorTextReadDelay = 50

export const setCursor = async (rowIndex: number, columnIndex: number): Promise<void> => {
  await ActiveEditorWorker.invoke('Editor.cursorSet', rowIndex, columnIndex)
}

export const handleFocus = async (): Promise<void> => {
  await ActiveEditorWorker.invoke('Editor.handleFocus')
}

export const handleBlur = async (): Promise<void> => {
  await ActiveEditorWorker.invoke('Editor.handleBlur')
}

export const cancelSelection = async (): Promise<void> => {
  await ActiveEditorWorker.invoke('Editor.cancelSelection')
}

export const openCompletion = async (): Promise<void> => {
  await ActiveEditorWorker.invoke('Editor.openCompletion')
}

export const closeCompletion = async (): Promise<void> => {
  await ActiveEditorWorker.invoke('EditorCompletion.close')
}

export const openEditorContextMenu = async (): Promise<void> => {
  await ActiveEditorWorker.invoke('Editor.handleContextMenu', 0, 0)
}

export const invokeTabCompletion = async (): Promise<void> => {
  await ActiveEditorWorker.invoke('Editor.tabCompletion')
}

export const executeTabCompletion = async (): Promise<void> => {
  await ActiveEditorWorker.invoke('Editor.tabCompletion')
}

export const invokeBraceCompletion = async (text: string): Promise<void> => {
  await ActiveEditorWorker.invoke('Editor.braceCompletion', text)
}

export const cursorCharacterRight = async (): Promise<void> => {
  await ActiveEditorWorker.invoke('Editor.cursorCharacterRight')
}

export const cursorCharacterLeft = async (): Promise<void> => {
  await ActiveEditorWorker.invoke('Editor.cursorCharacterLeft')
}

export const copyLineDown = async (): Promise<void> => {
  await ActiveEditorWorker.invoke('Editor.copyLineDown')
}

export const cursorDown = async (): Promise<void> => {
  await ActiveEditorWorker.invoke('Editor.cursorDown')
}

export const selectDown = async (): Promise<void> => {
  await ActiveEditorWorker.invoke('Editor.selectDown')
}

export const selectLine = async (): Promise<void> => {
  await ActiveEditorWorker.invoke('Editor.selectLine')
}

export const selectAllLeft = async (): Promise<void> => {
  await ActiveEditorWorker.invoke('Editor.selectAllLeft')
}

export const selectionGrow = async (): Promise<void> => {
  await ActiveEditorWorker.invoke('Editor.selectionGrow')
}

export const selectionShrink = async (): Promise<void> => {
  await ActiveEditorWorker.invoke('Editor.selectionShrink')
}

export const selectAllRight = async (): Promise<void> => {
  await ActiveEditorWorker.invoke('Editor.selectAllRight')
}

export const selectAllOccurrences = async (): Promise<void> => {
  await ActiveEditorWorker.invoke('Editor.selectAllOccurrences')
}

export const selectUp = async (): Promise<void> => {
  await ActiveEditorWorker.invoke('Editor.selectUp')
}

export const cursorUp = async (): Promise<void> => {
  await ActiveEditorWorker.invoke('Editor.cursorUp')
}

export const cursorWordLeft = async (): Promise<void> => {
  await ActiveEditorWorker.invoke('Editor.cursorWordLeft')
}

export const selectWordLeft = async (): Promise<void> => {
  await ActiveEditorWorker.invoke('Editor.selectWordLeft')
}

export const selectWordRight = async (): Promise<void> => {
  await ActiveEditorWorker.invoke('Editor.selectWordRight')
}

export const setText = async (text: string): Promise<void> => {
  await ActiveEditorWorker.invoke('Editor.setText', text)
}

export const setJsonAsText = async (value: unknown): Promise<void> => {
  const text: string | undefined = JSON.stringify(value, null, 2)
  if (!text) {
    throw new TypeError('Value cannot be serialized as JSON')
  }
  await setText(`${text}\n`)
}

export const deleteAll = async (): Promise<void> => {
  await ActiveEditorWorker.invoke('Editor.deleteAll')
}

export const selectCharacterLeft = async (): Promise<void> => {
  await ActiveEditorWorker.invoke('Editor.selectCharacterLeft')
}

export const selectCharacterRight = async (): Promise<void> => {
  await ActiveEditorWorker.invoke('Editor.selectCharacterRight')
}

export const deleteCharacterLeft = async (): Promise<void> => {
  await ActiveEditorWorker.invoke('Editor.deleteCharacterLeft')
}

export const deleteWordPartRight = async (): Promise<void> => {
  await ActiveEditorWorker.invoke('Editor.deleteWordPartRight')
}

export const deleteWordRight = async (): Promise<void> => {
  await ActiveEditorWorker.invoke('Editor.deleteWordRight')
}

export const deleteWordPartLeft = async (): Promise<void> => {
  await ActiveEditorWorker.invoke('Editor.deleteWordPartLeft')
}

export const deleteWordLeft = async (): Promise<void> => {
  await ActiveEditorWorker.invoke('Editor.deleteWordLeft')
}

export const deleteHorizontalRight = async (): Promise<void> => {
  await ActiveEditorWorker.invoke('Editor.deleteHorizontalRight')
}

export const deleteCharacterRight = async (): Promise<void> => {
  await ActiveEditorWorker.invoke('Editor.deleteCharacterRight')
}

export const cursorWordRight = async (): Promise<void> => {
  await ActiveEditorWorker.invoke('Editor.cursorWordRight')
}

export const goToDefinition = async (): Promise<void> => {
  await ActiveEditorWorker.invoke('Editor.goToDefinition')
}

export const openHover = async (): Promise<void> => {
  await ActiveEditorWorker.invoke('Editor.showHover2')
}

export const goToTypeDefinition = async (): Promise<void> => {
  await ActiveEditorWorker.invoke('Editor.goToTypeDefinition')
}

export const type = async (text: string): Promise<void> => {
  await ActiveEditorWorker.invoke('Editor.type', text)
}

export const findAllReferences = async (): Promise<void> => {
  await RendererWorker.invoke('SideBar.show', 'References', /* focus */ true)
}

export const findAllImplementations = async (): Promise<void> => {
  await RendererWorker.invoke('SideBar.show', 'Implementations', /* focus */ true)
}

export const setSelections = async (selections: Uint32Array | readonly number[]): Promise<void> => {
  await ActiveEditorWorker.invoke('Editor.setSelections', selections)
}

export const selectNextOccurrence = async (): Promise<void> => {
  await ActiveEditorWorker.invoke('Editor.selectNextOccurrence')
}

export const selectPreviousOccurrence = async (): Promise<void> => {
  await ActiveEditorWorker.invoke('Editor.selectPreviousOccurrence')
}

export const openFindWidget = async (): Promise<void> => {
  await ActiveEditorWorker.invoke('Editor.openFind')
}

export const setDeltaY = async (deltaY: number): Promise<void> => {
  await ActiveEditorWorker.invoke('Editor.setDeltaY', deltaY)
}

export const format = async (): Promise<void> => {
  await ActiveEditorWorker.invoke('Editor.format')
}

export const indentMore = async (): Promise<void> => {
  await ActiveEditorWorker.invoke('Editor.indentMore')
}

export const indentLess = async (): Promise<void> => {
  await ActiveEditorWorker.invoke('Editor.indentLess')
}

export const moveLineDown = async (): Promise<void> => {
  await ActiveEditorWorker.invoke('Editor.moveLineDown')
}

export const pasteText = async (text: string): Promise<void> => {
  await ActiveEditorWorker.invoke('Editor.pasteText', text)
}

export const sortLinesAscending = async (): Promise<void> => {
  await ActiveEditorWorker.invoke('Editor.sortLinesAscending')
}

export const typeWithAutoClosing = async (text: string): Promise<void> => {
  await ActiveEditorWorker.invoke('Editor.typeWithAutoClosing', text)
}

export const handleTab = async (): Promise<void> => {
  await ActiveEditorWorker.invoke('Editor.handleTab')
}

export const unIndent = async (): Promise<void> => {
  await ActiveEditorWorker.invoke('Editor.unIndent')
}

export const insertLineBreak = async (): Promise<void> => {
  await ActiveEditorWorker.invoke('Editor.insertLineBreak')
}

export const openSourceActions = async (): Promise<void> => {
  await ActiveEditorWorker.invoke('Editor.showSourceActions2')
}

export const sourceActionsSelectCurrent = async (): Promise<void> => {
  await ActiveEditorWorker.invoke('EditorSourceActions.selectCurrent')
}

export const openCompletionDetails = async (): Promise<void> => {
  await ActiveEditorWorker.invoke('EditorCompletion.openDetails')
}

export const closeCompletionDetails = async (): Promise<void> => {
  await ActiveEditorWorker.invoke('EditorCompletion.closeDetails')
}

export const toggleCompletionDetails = async (): Promise<void> => {
  await ActiveEditorWorker.invoke('EditorCompletion.toggleDetails')
}

export const organizeImports = async (): Promise<void> => {
  await ActiveEditorWorker.invoke('Editor.organizeImports')
}

export const addAllMissingImports = async (): Promise<void> => {
  await ActiveEditorWorker.invoke('Editor.addAllMissingImports')
}

export const sortImports = async (): Promise<void> => {
  await ActiveEditorWorker.invoke('Editor.sortImports')
}

export const toggleLineComment = async (): Promise<void> => {
  await ActiveEditorWorker.invoke('Editor.toggleLineComment')
}

export const toggleBlockComment = async (): Promise<void> => {
  await ActiveEditorWorker.invoke('Editor.toggleBlockComment')
}

export const selectAll = async (): Promise<void> => {
  await ActiveEditorWorker.invoke('Editor.toggleBlockComment')
}

export const openColorPicker = async (): Promise<void> => {
  await ActiveEditorWorker.invoke('Editor.openColorPicker')
}

export const openFind = async (): Promise<void> => {
  await ActiveEditorWorker.invoke('Editor.openFind2')
}

export const deleteAllLeft = async (): Promise<void> => {
  await ActiveEditorWorker.invoke('Editor.deleteAllLeft')
}

export const deleteAllRight = async (): Promise<void> => {
  await ActiveEditorWorker.invoke('Editor.deleteAllRight')
}

export const cursorWordPartLeft = async (): Promise<void> => {
  await ActiveEditorWorker.invoke('Editor.cursorWordPartLeft')
}

export const cursorWordPartRight = async (): Promise<void> => {
  await ActiveEditorWorker.invoke('Editor.cursorWordPartRight')
}

export const cursorEnd = async (): Promise<void> => {
  await ActiveEditorWorker.invoke('Editor.cursorEnd')
}

export const cursorHome = async (): Promise<void> => {
  await ActiveEditorWorker.invoke('Editor.cursorHome')
}

export const copyLineUp = async (): Promise<void> => {
  await ActiveEditorWorker.invoke('Editor.copyLineUp')
}

export const copy = async (): Promise<void> => {
  await ActiveEditorWorker.invoke('Editor.copy')
}

export const closeColorPicker = async (): Promise<void> => {
  await ActiveEditorWorker.invoke('Editor.closeColorPicker')
}

export const openContextMenu = async (): Promise<void> => {
  const button = 0
  const x = 0
  const y = 0
  await ActiveEditorWorker.invoke('Editor.contextMenu', button, x, y)
}

export const getText = async (): Promise<string> => {
  const text = await ActiveEditorWorker.invokeMainArea('Editor.getText')
  if (typeof text === 'string') {
    return text
  }
  const key = await getEditorKey()
  return EditorWorker.invoke('Editor.getText', key)
}

export const getTextAsJson = async <T = unknown>(): Promise<T> => {
  const text = await getText()
  return JSON.parse(text) as T
}

export const rename = async (): Promise<void> => {
  await ActiveEditorWorker.invoke('Editor.rename')
}

export const showHover = async (): Promise<void> => {
  await ActiveEditorWorker.invoke('Editor.showHover2')
}

export const openRename = async (): Promise<void> => {
  await ActiveEditorWorker.invoke('Editor.openRename')
}

export const rename2 = async (newName: string): Promise<void> => {
  await openRename()

  await ActiveEditorWorker.invoke('EditorRename.handleInput', newName, InputSource.Script)

  await ActiveEditorWorker.invoke('EditorRename.accept')
}

export const growSelection = async (): Promise<void> => {
  await ActiveEditorWorker.invoke('Editor.selectionGrow')
}

export const shrinkSelection = async (): Promise<void> => {
  await ActiveEditorWorker.invoke('Editor.selectionShrink')
}

export const getSelections = async (): Promise<Uint32Array> => {
  const key = await getEditorKey()

  return EditorWorker.invoke('Editor.getSelections', key)
}

export const shouldHaveText = async (expectedText: string): Promise<void> => {
  let text = await getText()
  for (let attempt = 1; text !== expectedText && attempt < editorTextReadAttempts; attempt++) {
    await new Promise((resolve) => globalThis.setTimeout(resolve, editorTextReadDelay))
    text = await getText()
  }
  if (text !== expectedText) {
    throw new Error(`Expected editor to have text ${expectedText} but was ${text}`)
  }
}

export const shouldHaveUri = async (expectedUri: string): Promise<void> => {
  let actualUri = await RendererWorker.invoke('GetActiveEditor.getActiveUri')
  for (let attempt = 1; actualUri !== expectedUri && attempt < editorTextReadAttempts; attempt++) {
    await new Promise((resolve) => globalThis.setTimeout(resolve, editorTextReadDelay))
    actualUri = await RendererWorker.invoke('GetActiveEditor.getActiveUri')
  }
  if (actualUri !== expectedUri) {
    throw new Error(`Expected active editor URI to be ${expectedUri} but was ${actualUri}`)
  }
}

export const shouldContainText = async (expectedText: string): Promise<void> => {
  let text = await getText()
  for (let attempt = 1; attempt < editorTextReadAttempts && !text.includes(expectedText); attempt++) {
    await new Promise((resolve) => globalThis.setTimeout(resolve, editorTextReadDelay))
    text = await getText()
  }
  if (!text.includes(expectedText)) {
    throw new Error(`Expected editor to contain text ${expectedText} but was ${text}`)
  }
}

export const shouldHaveTokens = async (expectedTokens: readonly TokenRow[]): Promise<void> => {
  const key = await getEditorKey()
  const text = await EditorWorker.invoke('Editor.getTokens', key)
  if (areTokensEqual(text, expectedTokens)) {
    return
  }
  const stringifiedActual = JSON.stringify(text)
  const stringifiedExpected = JSON.stringify(expectedTokens)
  throw new Error(`Expected editor to have tokens ${stringifiedExpected} but was ${stringifiedActual}`)
}

export const shouldHaveSelections = async (expectedSelections: Uint32Array): Promise<void> => {
  const key = await getEditorKey()
  const selections = await EditorWorker.invoke('Editor.getSelections', key)
  if (!areSelectionsEqual(selections, expectedSelections)) {
    throw new Error(`Expected editor to have selections ${expectedSelections} but was ${selections}`)
  }
}

export const undo = async (): Promise<void> => {
  await EditorWorker.invoke('Editor.undo')
}

export const redo = async (): Promise<void> => {
  await EditorWorker.invoke('Editor.redo')
}

export const shouldHaveDiagnostics = async (expectedDiagnostics: readonly Diagnostic[]): Promise<void> => {
  const key = await getEditorKey()
  const diagnostics = await EditorWorker.invoke('Editor.getDiagnostics', key)
  if (areDiagnosticsEqual(diagnostics, expectedDiagnostics)) {
    return
  }
  const stringifiedActual = JSON.stringify(diagnostics)
  const stringifiedExpected = JSON.stringify(expectedDiagnostics)
  throw new Error(`Expected editor to have diagnostics ${stringifiedExpected} but was ${stringifiedActual}`)
}

export const shouldHaveDiagnosticProviderResult = async (expectedDiagnostics: readonly Diagnostic[], editorId = 1): Promise<void> => {
  const [languageId, text, uri] = await Promise.all([
    EditorWorker.invoke('Editor.getLanguageId', editorId),
    EditorWorker.invoke('Editor.getText', editorId),
    EditorWorker.invoke('Editor.getUri', editorId),
  ])
  const textDocument = {
    documentId: editorId,
    languageId,
    text,
    uri,
  }
  const diagnostics = await ExtensionManagementWorker.invoke('Extensions.executeDiagnosticProvider', textDocument)
  if (areDiagnosticsEqual(diagnostics, expectedDiagnostics)) {
    return
  }
  const stringifiedActual = JSON.stringify(diagnostics)
  const stringifiedExpected = JSON.stringify(expectedDiagnostics)
  throw new Error(`Expected diagnostic provider result ${stringifiedExpected} but was ${stringifiedActual}`)
}

export const enableCompletionsOnType = async (): Promise<void> => {
  await Settings.update({
    'editor.completionsOnType': true,
  })
}

export const disableCompletionsOnType = async (): Promise<void> => {
  await Settings.update({
    'editor.completionsOnType': false,
  })
}

export const enableDiagnostics = async (): Promise<void> => {
  await Settings.update({
    'editor.diagnostics': true,
  })
}

export const disableDiagnostics = async (): Promise<void> => {
  await Settings.update({
    'editor.diagnostics': false,
  })
}
