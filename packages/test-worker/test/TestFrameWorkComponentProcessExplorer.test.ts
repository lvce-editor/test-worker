import { expect, test } from '@jest/globals'
import { RendererWorker } from '@lvce-editor/rpc-registry'
import type { ILocatorInternal } from '../src/parts/ILocatorInternal/ILocatorInternal.ts'
import * as ConditionType from '../src/parts/ConditionType/ConditionType.ts'
import * as ProcessExplorer from '../src/parts/TestFrameWorkComponentProcessExplorer/TestFrameWorkComponentProcessExplorer.ts'

const getSelector = (locator: unknown): string => {
  if (Array.isArray(locator)) {
    return locator
      .filter((part) => part.type === 1)
      .map((part) => part.selector)
      .join(' ')
  }
  return (locator as ILocatorInternal)._selector
}

const getParsed = (locator: unknown): readonly unknown[] => {
  return (locator as ILocatorInternal)._parsed
}

const normalizeConditionInvocations = (invocations: readonly (readonly unknown[])[]): readonly unknown[] => {
  return invocations.map(([command, locator, condition, options]) => [command, getSelector(locator), condition, options])
}

test('command helpers', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Developer.openProcessExplorer'() {
      return undefined
    },
    'ProcessExplorer.collapseAll'() {
      return undefined
    },
    'ProcessExplorer.debugProcess'() {
      return undefined
    },
    'ProcessExplorer.expandAll'() {
      return undefined
    },
    'ProcessExplorer.focusFirst'() {
      return undefined
    },
    'ProcessExplorer.focusLast'() {
      return undefined
    },
    'ProcessExplorer.focusNext'() {
      return undefined
    },
    'ProcessExplorer.focusPrevious'() {
      return undefined
    },
    'ProcessExplorer.handleArrowLeft'() {
      return undefined
    },
    'ProcessExplorer.handleArrowRight'() {
      return undefined
    },
    'ProcessExplorer.handleClickAt'() {
      return undefined
    },
    'ProcessExplorer.handleContextMenu'() {
      return undefined
    },
    'ProcessExplorer.handleDoubleClick'() {
      return undefined
    },
    'ProcessExplorer.killProcess'() {
      return undefined
    },
    'ProcessExplorer.refresh'() {
      return undefined
    },
    'ProcessExplorer.setUpdateInterval'() {
      return undefined
    },
  })

  await ProcessExplorer.open()
  await ProcessExplorer.setUpdateInterval(-1)
  await ProcessExplorer.refresh()
  await ProcessExplorer.setUpdateInterval(1000)
  await ProcessExplorer.collapseAll()
  await ProcessExplorer.expandAll()
  await ProcessExplorer.focusFirst()
  await ProcessExplorer.focusLast()
  await ProcessExplorer.focusNext()
  await ProcessExplorer.focusPrevious()
  await ProcessExplorer.handleArrowLeft()
  await ProcessExplorer.handleArrowRight()
  await ProcessExplorer.clickRow(2)
  await ProcessExplorer.doubleClickRow(3)
  await ProcessExplorer.openContextMenu(4)
  await ProcessExplorer.killProcess(5)
  await ProcessExplorer.debugProcess(6)

  expect(mockRpc.invocations).toStrictEqual([
    ['Developer.openProcessExplorer'],
    ['ProcessExplorer.setUpdateInterval', -1],
    ['ProcessExplorer.refresh'],
    ['ProcessExplorer.setUpdateInterval', 1000],
    ['ProcessExplorer.collapseAll'],
    ['ProcessExplorer.expandAll'],
    ['ProcessExplorer.focusFirst'],
    ['ProcessExplorer.focusLast'],
    ['ProcessExplorer.focusNext'],
    ['ProcessExplorer.focusPrevious'],
    ['ProcessExplorer.handleArrowLeft'],
    ['ProcessExplorer.handleArrowRight'],
    ['ProcessExplorer.handleClickAt', 2],
    ['ProcessExplorer.handleDoubleClick', 3],
    ['ProcessExplorer.handleContextMenu', 4],
    ['ProcessExplorer.killProcess', 5],
    ['ProcessExplorer.debugProcess', 6],
  ])
})

test('optional row index commands omit index when undefined', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'ProcessExplorer.debugProcess'() {
      return undefined
    },
    'ProcessExplorer.handleContextMenu'() {
      return undefined
    },
    'ProcessExplorer.handleDoubleClick'() {
      return undefined
    },
    'ProcessExplorer.killProcess'() {
      return undefined
    },
  })

  await ProcessExplorer.doubleClickRow()
  await ProcessExplorer.openContextMenu()
  await ProcessExplorer.killProcess()
  await ProcessExplorer.debugProcess()

  expect(mockRpc.invocations).toStrictEqual([
    ['ProcessExplorer.handleDoubleClick'],
    ['ProcessExplorer.handleContextMenu'],
    ['ProcessExplorer.killProcess'],
    ['ProcessExplorer.debugProcess'],
  ])
})

test('locator helpers use process explorer selectors', () => {
  expect(getSelector(ProcessExplorer.root())).toBe('.ProcessExplorer')
  expect(getSelector(ProcessExplorer.table())).toBe('.ProcessExplorerTable')
  expect(getSelector(ProcessExplorer.error())).toBe('.ProcessExplorerError')
  expect(getSelector(ProcessExplorer.rows())).toBe('.ProcessExplorerRow')
  expect(getSelector(ProcessExplorer.focusedRow())).toBe('.ProcessExplorerRowFocused')
  expect(getSelector(ProcessExplorer.expandedRow())).toBe('.ProcessExplorerRow[aria-expanded="true"]')
  expect(getSelector(ProcessExplorer.collapsedRow())).toBe('.ProcessExplorerRow[aria-expanded="false"]')
  expect(getSelector(ProcessExplorer.headerCell(1))).toBe('.ProcessExplorer .ProcessExplorerHeaderCell')
  expect(getSelector(ProcessExplorer.nameHeader())).toBe('.ProcessExplorer .ProcessExplorerHeaderCell')
  expect(getSelector(ProcessExplorer.pidHeader())).toBe('.ProcessExplorer .ProcessExplorerHeaderCell')
  expect(getSelector(ProcessExplorer.memoryHeader())).toBe('.ProcessExplorer .ProcessExplorerHeaderCell')
  expect(getSelector(ProcessExplorer.row(2))).toBe('.ProcessExplorerRow')
  expect(getSelector(ProcessExplorer.nameCell(2))).toBe('.ProcessExplorerRow .ProcessExplorerNameCell')
  expect(getSelector(ProcessExplorer.pidCell(2))).toBe('.ProcessExplorerRow .ProcessExplorerCell')
  expect(getSelector(ProcessExplorer.memoryCell(2))).toBe('.ProcessExplorerRow .ProcessExplorerCell')
})

test('indexed locator helpers keep nth selectors stable', () => {
  expect(getParsed(ProcessExplorer.headerCell(1))).toContainEqual({
    index: 1,
    type: 4,
  })
  expect(getParsed(ProcessExplorer.row(2))).toContainEqual({
    index: 2,
    type: 4,
  })
  expect(getParsed(ProcessExplorer.expandedRow())).toContainEqual({
    index: 0,
    type: 4,
  })
  expect(getParsed(ProcessExplorer.collapsedRow())).toContainEqual({
    index: 0,
    type: 4,
  })
  expect(getParsed(ProcessExplorer.pidCell(2))).toContainEqual({
    index: 1,
    type: 4,
  })
  expect(getParsed(ProcessExplorer.memoryCell(2))).toContainEqual({
    index: 2,
    type: 4,
  })
})

test('shouldBeOpen checks root and table visibility', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'TestFrameWork.checkSingleElementCondition'() {
      return {}
    },
  })

  await ProcessExplorer.shouldBeOpen()

  expect(normalizeConditionInvocations(mockRpc.invocations)).toStrictEqual([
    ['TestFrameWork.checkSingleElementCondition', '.ProcessExplorer', ConditionType.ToBeVisible, {}],
    ['TestFrameWork.checkSingleElementCondition', '.ProcessExplorerTable', ConditionType.ToBeVisible, {}],
  ])
})

test('shouldBeHealthy checks table visibility and hidden error', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'TestFrameWork.checkMultiElementCondition'() {
      return {}
    },
    'TestFrameWork.checkSingleElementCondition'() {
      return {}
    },
  })

  await ProcessExplorer.shouldBeHealthy()

  expect(normalizeConditionInvocations(mockRpc.invocations)).toStrictEqual([
    ['TestFrameWork.checkSingleElementCondition', '.ProcessExplorerTable', ConditionType.ToBeVisible, {}],
    ['TestFrameWork.checkMultiElementCondition', '.ProcessExplorerError', ConditionType.ToBeHidden, {}],
  ])
})

test('shouldHaveHeaders checks header text', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'TestFrameWork.checkSingleElementCondition'() {
      return {}
    },
  })

  await ProcessExplorer.shouldHaveHeaders()

  expect(normalizeConditionInvocations(mockRpc.invocations)).toStrictEqual([
    ['TestFrameWork.checkSingleElementCondition', '.ProcessExplorer .ProcessExplorerHeaderCell', ConditionType.ToHaveText, { text: 'Name' }],
    ['TestFrameWork.checkSingleElementCondition', '.ProcessExplorer .ProcessExplorerHeaderCell', ConditionType.ToHaveText, { text: 'PID' }],
    ['TestFrameWork.checkSingleElementCondition', '.ProcessExplorer .ProcessExplorerHeaderCell', ConditionType.ToHaveText, { text: 'Memory' }],
  ])
})

test('row assertion helpers check expected row locators', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'TestFrameWork.checkSingleElementCondition'() {
      return {}
    },
  })

  await ProcessExplorer.shouldHaveRow(1)
  await ProcessExplorer.shouldHaveFocusedRow()
  await ProcessExplorer.shouldHaveCollapsedRow()
  await ProcessExplorer.shouldHaveExpandedRow()

  expect(normalizeConditionInvocations(mockRpc.invocations)).toStrictEqual([
    ['TestFrameWork.checkSingleElementCondition', '.ProcessExplorerRow', ConditionType.ToBeVisible, {}],
    ['TestFrameWork.checkSingleElementCondition', '.ProcessExplorerRow .ProcessExplorerNameCell', ConditionType.ToBeVisible, {}],
    ['TestFrameWork.checkSingleElementCondition', '.ProcessExplorerRow .ProcessExplorerCell', ConditionType.ToBeVisible, {}],
    ['TestFrameWork.checkSingleElementCondition', '.ProcessExplorerRow .ProcessExplorerCell', ConditionType.ToBeVisible, {}],
    ['TestFrameWork.checkSingleElementCondition', '.ProcessExplorerRowFocused', ConditionType.ToBeVisible, {}],
    ['TestFrameWork.checkSingleElementCondition', '.ProcessExplorerRow[aria-expanded="false"]', ConditionType.ToBeVisible, {}],
    ['TestFrameWork.checkSingleElementCondition', '.ProcessExplorerRow[aria-expanded="true"]', ConditionType.ToBeVisible, {}],
  ])
})
