import { ExtensionManagementWorker, RendererWorker } from '@lvce-editor/rpc-registry'

export const execute = async <Result = unknown>(id: string, ...args: readonly unknown[]): Promise<Result> => {
  return RendererWorker.invoke(id, ...args)
}

export const executeExtensionCommand = async (commandId: string, ...args: readonly unknown[]): Promise<unknown> => {
  return ExtensionManagementWorker.invoke('Extensions.executeCommand', commandId, ...args)
}
