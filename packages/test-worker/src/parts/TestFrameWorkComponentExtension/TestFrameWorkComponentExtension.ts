import { ExtensionManagementWorker, RendererWorker } from '@lvce-editor/rpc-registry'
import { createAddedExtension, disposeAfterError, type AddedExtension } from '../AddedExtension/AddedExtension.ts'

export interface FormattingTextDocument {
  readonly documentId?: number
  readonly languageId: string
  readonly text?: string
  readonly uri?: string
}

export interface CompletionTextDocument {
  readonly documentId?: number
  readonly languageId: string
  readonly text?: string
  readonly uri?: string
}

export interface FormattingEdit {
  readonly endOffset: number
  readonly inserted: string
  readonly startOffset: number
}

export interface CompletionItem {
  readonly label: string
  readonly [key: string]: unknown
}

// Use `await using _extension = await Extension.addWebExtension(uri)` to remove the extension when the test ends.
export const addWebExtension = async (relativePath: string): Promise<AddedExtension> => {
  // TODO compute absolutePath
  const absolutePath = relativePath
  await ExtensionManagementWorker.invoke('Extensions.addWebExtension', absolutePath)
  const extension = createAddedExtension(absolutePath)
  try {
    await RendererWorker.invoke('ExtensionMeta.addWebExtension', absolutePath)
  } catch (error) {
    await disposeAfterError(extension)
    throw error
  }
  return extension
}

export const executeFormattingProvider = async (
  textDocument: FormattingTextDocument,
  ...args: readonly unknown[]
): Promise<readonly FormattingEdit[]> => {
  return ExtensionManagementWorker.invoke('Extensions.executeFormattingProvider', textDocument, ...args)
}

export const executeCompletionProvider = async (
  textDocument: CompletionTextDocument,
  ...args: readonly unknown[]
): Promise<readonly CompletionItem[]> => {
  return ExtensionManagementWorker.invoke('Extensions.executeCompletionProvider', textDocument, ...args)
}

export const enableWorkspace = async (id: string): Promise<void> => {
  await ExtensionManagementWorker.enableWorkspace(id)
}

export const disableWorkspace = async (id: string): Promise<void> => {
  await ExtensionManagementWorker.disableWorkspace(id)
}

// The renderer worker does not support node extensions yet and rejects this call.
export const addNodeExtension = async (relativePath: string): Promise<AddedExtension> => {
  // TODO compute absolutePath
  const absolutePath = relativePath
  await RendererWorker.invoke('ExtensionMeta.addNodeExtension', absolutePath)
  return createAddedExtension(absolutePath)
}

export const activateByEvent = async (event: string, assetDir: string, platform: number): Promise<void> => {
  await ExtensionManagementWorker.invoke('Extensions.activateByEvent', event, assetDir, platform)
}
