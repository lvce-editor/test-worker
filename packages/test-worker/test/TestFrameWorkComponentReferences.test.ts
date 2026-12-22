import { expect, test } from '@jest/globals'
import { RendererWorker } from '@lvce-editor/rpc-registry'
import * as References from '../src/parts/TestFrameWorkComponentReferences/TestFrameWorkComponentReferences.ts'

test('clear', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'References.clear'() {
      return undefined
    },
  })

  await References.clear()

  expect(mockRpc.invocations).toStrictEqual([['References.clear']])
})

test('collapseAll', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'References.collapseAll'() {
      return undefined
    },
  })

  await References.collapseAll()

  expect(mockRpc.invocations).toStrictEqual([['References.collapseAll']])
})

test('refresh', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'References.refresh'() {
      return undefined
    },
  })

  await References.refresh()

  expect(mockRpc.invocations).toStrictEqual([['References.refresh']])
})
