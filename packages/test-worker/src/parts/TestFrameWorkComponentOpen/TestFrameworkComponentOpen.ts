import { OpenerWorker } from '@lvce-editor/rpc-registry'
import { AssertionError } from '../AssertionError/AssertionError.ts'

export const enableMemoryOpener = async (): Promise<void> => {
  await OpenerWorker.enableMemoryOpener()
}

export const disableMemoryOpener = async (): Promise<void> => {
  await OpenerWorker.invoke('Open.disableMemoryOpener')
}

const matchesExpectedText = (actualText: string, expectedText: string | RegExp): boolean => {
  if (typeof expectedText === 'string') {
    return actualText === expectedText
  }
  return expectedText.test(actualText)
}

export const shouldHaveUrl = async (expectedText: string | RegExp): Promise<void> => {
  const actualText = await OpenerWorker.readOpenedUrl()
  if (!matchesExpectedText(actualText, expectedText)) {
    throw new AssertionError(`expected opened url to be "${expectedText}" but was "${actualText}"`)
  }
}
