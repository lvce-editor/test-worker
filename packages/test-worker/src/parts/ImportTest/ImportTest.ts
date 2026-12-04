import type { Api } from '../Api/Api.ts'
import type { shouldSkipTest } from '../ShouldSkipTest/ShouldSkipTest.ts'
import type { setMockRpc } from '../TestState/TestState.ts'
import * as ImportScript from '../ImportScript/ImportScript.ts'
import { VError } from '../VError/VError.ts'

interface TestModule {
  readonly mockRpc?: Parameters<typeof setMockRpc>[0]
  readonly name: string
  readonly skip?: Parameters<typeof shouldSkipTest>[0]
  readonly test?: (globals: Api) => unknown
}

export const importTest = async (url: string): Promise<TestModule> => {
  try {
    return await ImportScript.importScript<TestModule>(url)
  } catch (error) {
    throw new VError(error, 'Failed to import test')
  }
}
