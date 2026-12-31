import { RendererWorker } from '@lvce-editor/rpc-registry'

export interface AddedExtension {
  [Symbol.asyncDispose](): Promise<void>
}

// The renderer worker also removes the extension from the extension management worker.
const removeExtension = async (absolutePath: string): Promise<void> => {
  await RendererWorker.invoke('ExtensionMeta.removeWebExtension', absolutePath)
}

export const createAddedExtension = (absolutePath: string): AddedExtension => {
  let disposal: Promise<void> | undefined
  return {
    async [Symbol.asyncDispose](): Promise<void> {
      disposal ||= removeExtension(absolutePath)
      await disposal
    },
  }
}

// Reports the original error even if the cleanup fails too.
export const disposeAfterError = async (extension: AddedExtension): Promise<void> => {
  try {
    await extension[Symbol.asyncDispose]()
  } catch {
    // ignore
  }
}
