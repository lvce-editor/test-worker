import { expect, test } from '@jest/globals'
import { RendererWorker } from '@lvce-editor/rpc-registry'
import type { ILocatorInternal } from '../src/parts/ILocatorInternal/ILocatorInternal.ts'
import * as WorkersView from '../src/parts/TestFrameWorkComponentWorkersView/TestFrameWorkComponentWorkersView.ts'

const getSelector = (locator: unknown): string => (locator as ILocatorInternal)._selector
const getNth = (locator: unknown): number | undefined => (locator as ILocatorInternal)._parsed.find((part) => part.type === 4)?.index

test('open and refresh', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Main.openUri'() {},
    'Workers.autoRefresh'() {},
    'Workers.refresh'() {},
    'Workers.resize'() {},
    'Workers.setError'() {},
  })

  const error = new Error('Workers view test error')
  await WorkersView.open()
  await WorkersView.setError(error)
  await WorkersView.autoRefresh()
  await WorkersView.refresh()
  await WorkersView.resize(800, 600)

  expect(mockRpc.invocations).toStrictEqual([
    ['Main.openUri', 'workers:///1'],
    ['Workers.setError', error],
    ['Workers.autoRefresh'],
    ['Workers.refresh'],
    ['Workers.resize', 0, 0, 800, 600],
  ])
})

test('locators', () => {
  expect(getSelector(WorkersView.root())).toBe('.WorkersView')
  expect(getSelector(WorkersView.heading())).toBe('.WorkersView h1')
  expect(getSelector(WorkersView.table())).toBe('.WorkersView [role="table"][aria-label="Workers"]')
  expect(getSelector(WorkersView.error())).toBe('.WorkersView [role="alert"]')
  expect(getSelector(WorkersView.headerCell(0))).toBe('.WorkersView .WorkersViewTableHeaderCell')
  expect(getNth(WorkersView.nameHeader())).toBe(0)
  expect(getNth(WorkersView.memoryHeader())).toBe(1)
  expect(getSelector(WorkersView.headerButton(0))).toBe('.WorkersView .WorkersViewTableHeaderButton')
  expect(getNth(WorkersView.nameHeaderButton())).toBe(0)
  expect(getNth(WorkersView.memoryHeaderButton())).toBe(1)
})
