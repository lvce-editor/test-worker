import { RendererWorker } from '@lvce-editor/rpc-registry'
import { createId } from '../CreateId/CreateId.ts'

const callbacks: Record<number, () => void> = Object.create(null)

export const executeCallback = (id: number): void => {
  const fn = callbacks[id]
  delete callbacks[id]
  fn()
}

export const registerCallbackCommand = async (commandId: string): Promise<{ readonly promise: Promise<void> }> => {
  const id = createId()
  const { promise, resolve } = Promise.withResolvers<void>()
  callbacks[id] = resolve

  await RendererWorker.invoke(`Test.registerTestCommand`, commandId)
  return {
    promise,
  }
}
