import { RendererWorker } from '@lvce-editor/rpc-registry'

export const update = (settings: unknown): Promise<void> => {
  return RendererWorker.invoke('Preferences.update', settings)
}

export const enableDiagnostics = (): Promise<void> => {
  return RendererWorker.invoke('Preferences.update', { 'editor.diagnostics': true })
}

export const disableDiagnostics = (): Promise<void> => {
  return RendererWorker.invoke('Preferences.update', { 'editor.diagnostics': false })
}
