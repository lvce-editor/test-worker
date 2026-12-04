import type { Api } from '../Api/Api.ts'
import * as Assert from '../Assert/Assert.ts'

interface PendingTest {
  readonly fn: (globals: Api) => unknown
  readonly name: string
}

interface MockRpc {
  readonly commands?: Readonly<Record<string, unknown>>
  readonly name: string
}

const state = {
  mockRpcs: Object.create(null) as Record<string, MockRpc | undefined>,
  pendingTests: [] as PendingTest[],
}

export const addTest = (name: string, fn: PendingTest['fn']): void => {
  state.pendingTests.push({ fn, name })
}

export const getTests = (): PendingTest[] => {
  const tests = state.pendingTests
  state.pendingTests = []
  return tests
}

export const setMockRpc = (mockRpc: MockRpc): void => {
  Assert.object(mockRpc)
  Assert.string(mockRpc.name)
  state.mockRpcs[mockRpc.name] = mockRpc
}

export const getMockRpc = (name: string): MockRpc | undefined => {
  return state.mockRpcs[name]
}
