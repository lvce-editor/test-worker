import { test, expect } from '@jest/globals'
import { RendererWorker } from '@lvce-editor/rpc-registry'
import * as Explorer from '../src/parts/TestFrameWorkComponentExplorer/TestFrameWorkComponentExplorer.ts'

test('handlePointerDown', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Explorer.handlePointerDown'() {
      return undefined
    },
  })

  await Explorer.handlePointerDown(0, 10, 20)

  expect(mockRpc.invocations).toStrictEqual([['Explorer.handlePointerDown', 0, 10, 20]])
})

test('handleResize', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Explorer.handleResize'() {
      return undefined
    },
  })

  const dimensions = { height: 506, width: 240 }

  await Explorer.handleResize(dimensions)

  expect(mockRpc.invocations).toStrictEqual([['Explorer.handleResize', dimensions]])
})

test('handleResize with coordinates', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Explorer.handleResize'() {
      return undefined
    },
  })

  const dimensions = { height: 506, width: 240, x: 10, y: 20 }

  await Explorer.handleResize(dimensions)

  expect(mockRpc.invocations).toStrictEqual([['Explorer.handleResize', dimensions]])
})

test('openContextMenu', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Explorer.handleContextMenuKeyboard'() {
      return undefined
    },
  })

  await Explorer.openContextMenu(5)

  expect(mockRpc.invocations).toStrictEqual([['Explorer.handleContextMenuKeyboard', 5]])
})

test('handleDragLeave', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Explorer.handleDragLeave'() {
      return undefined
    },
  })

  await Explorer.handleDragLeave()

  expect(mockRpc.invocations).toStrictEqual([['Explorer.handleDragLeave']])
})

test('handleBlur', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Explorer.handleBlur'() {
      return undefined
    },
  })

  await Explorer.handleBlur()

  expect(mockRpc.invocations).toStrictEqual([['Explorer.handleBlur']])
})

test('handleEscape', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Explorer.handleEscape'() {
      return undefined
    },
  })

  await Explorer.handleEscape()

  expect(mockRpc.invocations).toStrictEqual([['Explorer.handleEscape']])
})

test('handleDropIndex', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Explorer.handleDropIndex'() {
      return undefined
    },
  })

  const fileHandles: readonly FileSystemHandle[] = [
    {
      async isSameEntry(): Promise<boolean> {
        return true
      },
      kind: 'file',
      name: 'test.txt',
    },
  ]
  const paths = ['/tmp/test.txt']

  await Explorer.handleDropIndex(fileHandles, paths, 2)

  expect(mockRpc.invocations).toStrictEqual([['Explorer.handleDropIndex', fileHandles, paths, 2]])
})

test('handleInputBlur', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Explorer.handleInputBlur'() {
      return undefined
    },
  })

  await Explorer.handleInputBlur()

  expect(mockRpc.invocations).toStrictEqual([['Explorer.handleInputBlur']])
})

test('focus', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Explorer.focusIndex'() {
      return undefined
    },
  })

  await Explorer.focus()

  expect(mockRpc.invocations).toStrictEqual([['Explorer.focusIndex', -1]])
})

test('setDeltaY', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Explorer.setDeltaY'() {
      return undefined
    },
  })

  await Explorer.setDeltaY(42)

  expect(mockRpc.invocations).toStrictEqual([['Explorer.setDeltaY', 42]])
})

test('focusNext', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Explorer.focusNext'() {
      return undefined
    },
  })

  await Explorer.focusNext()

  expect(mockRpc.invocations).toStrictEqual([['Explorer.focusNext']])
})

test('focusNone', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Explorer.focusNone'() {
      return undefined
    },
  })

  await Explorer.focusNone()

  expect(mockRpc.invocations).toStrictEqual([['Explorer.focusNone']])
})

test('focusPrevious', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Explorer.focusPrevious'() {
      return undefined
    },
  })

  await Explorer.focusPrevious()

  expect(mockRpc.invocations).toStrictEqual([['Explorer.focusPrevious']])
})

test('selectUp', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Explorer.selectUp'() {
      return undefined
    },
  })

  await Explorer.selectUp()

  expect(mockRpc.invocations).toStrictEqual([['Explorer.selectUp']])
})

test('handleDragOverIndex', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Explorer.handleDragOverIndex'() {
      return undefined
    },
  })

  await Explorer.handleDragOverIndex(3)

  expect(mockRpc.invocations).toStrictEqual([['Explorer.handleDragOverIndex', 3]])
})

test('selectDown', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Explorer.selectDown'() {
      return undefined
    },
  })

  await Explorer.selectDown()

  expect(mockRpc.invocations).toStrictEqual([['Explorer.selectDown']])
})

test('refresh', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Explorer.refresh'() {
      return undefined
    },
  })

  await Explorer.refresh()

  expect(mockRpc.invocations).toStrictEqual([['Explorer.refresh']])
})

test('focusIndex', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Explorer.focusIndex'() {
      return undefined
    },
  })

  await Explorer.focusIndex(7)

  expect(mockRpc.invocations).toStrictEqual([['Explorer.focusIndex', 7]])
})

test('clickCurrent', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Explorer.handleClickCurrent'() {
      return undefined
    },
  })

  await Explorer.clickCurrent()

  expect(mockRpc.invocations).toStrictEqual([['Explorer.handleClickCurrent']])
})

test('handleArrowLeft', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Explorer.handleArrowLeft'() {
      return undefined
    },
  })

  await Explorer.handleArrowLeft()

  expect(mockRpc.invocations).toStrictEqual([['Explorer.handleArrowLeft']])
})

test('handleArrowRight', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Explorer.handleArrowRight'() {
      return undefined
    },
  })

  await Explorer.handleArrowRight()

  expect(mockRpc.invocations).toStrictEqual([['Explorer.handleArrowRight']])
})

test('focusLast', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Explorer.focusLast'() {
      return undefined
    },
  })

  await Explorer.focusLast()

  expect(mockRpc.invocations).toStrictEqual([['Explorer.focusLast']])
})

test('focusFirst', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Explorer.focusFirst'() {
      return undefined
    },
  })

  await Explorer.focusFirst()

  expect(mockRpc.invocations).toStrictEqual([['Explorer.focusFirst']])
})

test('removeDirent', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Explorer.removeDirent'() {
      return undefined
    },
  })

  await Explorer.removeDirent()

  expect(mockRpc.invocations).toStrictEqual([['Explorer.removeDirent']])
})

test('expandRecursively', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Explorer.expandRecursively'() {
      return undefined
    },
  })

  await Explorer.expandRecursively()

  expect(mockRpc.invocations).toStrictEqual([['Explorer.expandRecursively']])
})

test('newFile', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Explorer.newFile'() {
      return undefined
    },
  })

  await Explorer.newFile()

  expect(mockRpc.invocations).toStrictEqual([['Explorer.newFile']])
})

test('newFolder', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Explorer.newFolder'() {
      return undefined
    },
  })

  await Explorer.newFolder()

  expect(mockRpc.invocations).toStrictEqual([['Explorer.newFolder']])
})

test('copyPath', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Explorer.copyPath'() {
      return undefined
    },
  })

  await Explorer.copyPath()

  expect(mockRpc.invocations).toStrictEqual([['Explorer.copyPath']])
})

test('copyRelativePath', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Explorer.copyRelativePath'() {
      return undefined
    },
  })

  await Explorer.copyRelativePath()

  expect(mockRpc.invocations).toStrictEqual([['Explorer.copyRelativePath']])
})

test('handleClick', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Explorer.handleClick'() {
      return undefined
    },
  })

  await Explorer.handleClick(4)

  expect(mockRpc.invocations).toStrictEqual([['Explorer.handleClick', 4]])
})

test('handleClickAt', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Explorer.handleClickAt'() {
      return undefined
    },
  })

  await Explorer.handleClickAt(true, 1, false, true, 100, 200)

  expect(mockRpc.invocations).toStrictEqual([['Explorer.handleClickAt', true, 1, false, true, 100, 200]])
})

test('handleClickOpenFolder', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Explorer.handleClickOpenFolder'() {
      return undefined
    },
  })

  await Explorer.handleClickOpenFolder()

  expect(mockRpc.invocations).toStrictEqual([['Explorer.handleClickOpenFolder']])
})

test('handleDoubleClick', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Explorer.handleDoubleClick'() {
      return undefined
    },
  })

  await Explorer.handleDoubleClick(100, 200)

  expect(mockRpc.invocations).toStrictEqual([['Explorer.handleDoubleClick', 100, 200]])
})

test('handleDrop', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Explorer.handleDrop'() {
      return undefined
    },
  })

  await Explorer.handleDrop(150, 250, 42)

  expect(mockRpc.invocations).toStrictEqual([['Explorer.handleDrop', 150, 250, 42]])
})

test('handleKeyDown', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Explorer.handleKeyDown'() {
      return undefined
    },
  })

  await Explorer.handleKeyDown(false, 'a')

  expect(mockRpc.invocations).toStrictEqual([['Explorer.handleKeyDown', false, 'a']])
})

test('rename', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Explorer.renameDirent'() {
      return undefined
    },
  })

  await Explorer.rename()

  expect(mockRpc.invocations).toStrictEqual([['Explorer.renameDirent']])
})

test('selectAll', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Explorer.selectAll'() {
      return undefined
    },
  })

  await Explorer.selectAll()

  expect(mockRpc.invocations).toStrictEqual([['Explorer.selectAll']])
})

test('renameDirent', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Explorer.renameDirent'() {
      return undefined
    },
  })

  await Explorer.renameDirent()

  expect(mockRpc.invocations).toStrictEqual([['Explorer.renameDirent']])
})

test('cancelEdit', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Explorer.cancelEdit'() {
      return undefined
    },
  })

  await Explorer.cancelEdit()

  expect(mockRpc.invocations).toStrictEqual([['Explorer.cancelEdit']])
})

test('acceptEdit', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Explorer.acceptEdit'() {
      return undefined
    },
  })

  await Explorer.acceptEdit()

  expect(mockRpc.invocations).toStrictEqual([['Explorer.acceptEdit']])
})

test('updateEditingValue', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Explorer.updateEditingValue'() {
      return undefined
    },
  })

  await Explorer.updateEditingValue('new-file-name')

  expect(mockRpc.invocations).toStrictEqual([['Explorer.updateEditingValue', 'new-file-name']])
})

test('expandAll', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Explorer.expandAll'() {
      return undefined
    },
  })

  await Explorer.expandAll()

  expect(mockRpc.invocations).toStrictEqual([['Explorer.expandAll']])
})

test('collapseAll', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Explorer.collapseAll'() {
      return undefined
    },
  })

  await Explorer.collapseAll()

  expect(mockRpc.invocations).toStrictEqual([['Explorer.collapseAll']])
})

test('handleDragOver', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Explorer.handleDragOver'() {
      return undefined
    },
  })

  await Explorer.handleDragOver(120, 180)

  expect(mockRpc.invocations).toStrictEqual([['Explorer.handleDragOver', 120, 180]])
})

test('handleCut', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Explorer.handleCut'() {
      return undefined
    },
  })

  await Explorer.handleCut()

  expect(mockRpc.invocations).toStrictEqual([['Explorer.handleCut']])
})

test('handleCopy', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Explorer.handleCopy'() {
      return undefined
    },
  })

  await Explorer.handleCopy()

  expect(mockRpc.invocations).toStrictEqual([['Explorer.handleCopy']])
})

test('handlePaste', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Explorer.handlePaste'() {
      return undefined
    },
  })

  await Explorer.handlePaste()

  expect(mockRpc.invocations).toStrictEqual([['Explorer.handlePaste']])
})

test('selectIndices', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Explorer.selectIndices'() {
      return undefined
    },
  })

  const indices = [0, 2, 4, 6]
  await Explorer.selectIndices(indices)

  expect(mockRpc.invocations).toStrictEqual([['Explorer.selectIndices', indices]])
})

test('toggleIndividualSelection', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Explorer.toggleIndividualSelection'() {
      return undefined
    },
  })

  await Explorer.toggleIndividualSelection(8)

  expect(mockRpc.invocations).toStrictEqual([['Explorer.toggleIndividualSelection', 8]])
})

test('restoreState', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Explorer.restoreState'() {
      return undefined
    },
  })
  const savedState: Explorer.ExplorerSavedState = {
    deltaY: 0,
    expandedPaths: ['/tmp/folder'],
    maxLineY: 10,
    minLineY: 0,
    root: '/tmp',
  }

  await Explorer.restoreState(savedState)

  expect(mockRpc.invocations).toStrictEqual([['Explorer.restoreState', savedState]])
})

test('restoreState without saved state', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Explorer.restoreState'() {
      return undefined
    },
  })

  await Explorer.restoreState()

  expect(mockRpc.invocations).toStrictEqual([['Explorer.restoreState']])
})

test('reveal', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Explorer.reveal'() {
      return undefined
    },
  })

  await Explorer.reveal('/tmp/file.txt')

  expect(mockRpc.invocations).toStrictEqual([['Explorer.reveal', '/tmp/file.txt']])
})

test('saveState', async () => {
  const savedState: Explorer.ExplorerSavedState = {
    deltaY: 0,
    expandedPaths: ['/tmp/folder'],
    maxLineY: 10,
    minLineY: 0,
    root: '/tmp',
  }
  using mockRpc = RendererWorker.registerMockRpc({
    'Explorer.saveState'() {
      return savedState
    },
  })

  const result = await Explorer.saveState()

  expect(result).toBe(savedState)
  expect(mockRpc.invocations).toStrictEqual([['Explorer.saveState']])
})
