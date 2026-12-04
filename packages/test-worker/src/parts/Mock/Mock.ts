import type { MockFn } from '../MockFn/MockFn.ts'
import { createId } from '../CreateId/CreateId.ts'

const mocks: Record<string, MockFn> = Object.create(null)

export const registerMock = (fn: MockFn): number => {
  const id = createId()
  mocks[id] = fn
  return id
}

export const executeMock = (id: number, ...args: readonly unknown[]): unknown => {
  const fn = mocks[id]
  return fn(...(args as never[]))
}

export const unregisterMock = (id: number): void => {
  delete mocks[id]
}
