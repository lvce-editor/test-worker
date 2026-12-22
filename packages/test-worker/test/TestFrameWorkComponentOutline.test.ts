import { expect, test } from '@jest/globals'
import { RendererWorker } from '@lvce-editor/rpc-registry'
import * as Outline from '../src/parts/TestFrameWorkComponentOutline/TestFrameWorkComponentOutline.ts'

test('collapseAll', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Outline.collapseAll'() {
      return undefined
    },
  })

  await Outline.collapseAll()
  expect(mockRpc.invocations).toStrictEqual([['Outline.collapseAll']])
})

test('expandAll', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Outline.expandAll'() {
      return undefined
    },
  })

  await Outline.expandAll()
  expect(mockRpc.invocations).toStrictEqual([['Outline.expandAll']])
})

test('focusChildOrExpand', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Outline.focusChildOrExpand'() {
      return undefined
    },
  })

  await Outline.focusChildOrExpand()
  expect(mockRpc.invocations).toStrictEqual([['Outline.focusChildOrExpand']])
})

test('focusFirst', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Outline.focusFirst'() {
      return undefined
    },
  })

  await Outline.focusFirst()
  expect(mockRpc.invocations).toStrictEqual([['Outline.focusFirst']])
})

test('focusLast', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Outline.focusLast'() {
      return undefined
    },
  })

  await Outline.focusLast()
  expect(mockRpc.invocations).toStrictEqual([['Outline.focusLast']])
})

test('focusNext', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Outline.focusNext'() {
      return undefined
    },
  })

  await Outline.focusNext()
  expect(mockRpc.invocations).toStrictEqual([['Outline.focusNext']])
})

test('focusParentOrCollapse', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Outline.focusParentOrCollapse'() {
      return undefined
    },
  })

  await Outline.focusParentOrCollapse()
  expect(mockRpc.invocations).toStrictEqual([['Outline.focusParentOrCollapse']])
})

test('focusPrevious', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Outline.focusPrevious'() {
      return undefined
    },
  })

  await Outline.focusPrevious()
  expect(mockRpc.invocations).toStrictEqual([['Outline.focusPrevious']])
})

test('handleBlur', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Outline.handleBlur'() {
      return undefined
    },
  })

  await Outline.handleBlur()
  expect(mockRpc.invocations).toStrictEqual([['Outline.handleBlur']])
})

test('handleClickItem', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Outline.handleClickItem'() {
      return undefined
    },
  })

  await Outline.handleClickItem(2)
  expect(mockRpc.invocations).toStrictEqual([['Outline.handleClickItem', 2]])
})

test('handleClickToggle', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Outline.handleClickToggle'() {
      return undefined
    },
  })

  await Outline.handleClickToggle(2)
  expect(mockRpc.invocations).toStrictEqual([['Outline.handleClickToggle', 2]])
})

test('handleFocus', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Outline.handleFocus'() {
      return undefined
    },
  })

  await Outline.handleFocus()
  expect(mockRpc.invocations).toStrictEqual([['Outline.handleFocus']])
})

test('handleWheel', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Outline.handleWheel'() {
      return undefined
    },
  })

  await Outline.handleWheel(0, -500)
  expect(mockRpc.invocations).toStrictEqual([['Outline.handleWheel', 0, -500]])
})

test('refresh', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Outline.refresh'() {
      return undefined
    },
  })

  await Outline.refresh()
  expect(mockRpc.invocations).toStrictEqual([['Outline.refresh']])
})

test('selectFocused', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Outline.selectFocused'() {
      return undefined
    },
  })

  await Outline.selectFocused()
  expect(mockRpc.invocations).toStrictEqual([['Outline.selectFocused']])
})

test('toggleFocused', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Outline.toggleFocused'() {
      return undefined
    },
  })

  await Outline.toggleFocused()
  expect(mockRpc.invocations).toStrictEqual([['Outline.toggleFocused']])
})
