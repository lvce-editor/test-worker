import { expect, test } from '@jest/globals'
import { RendererWorker } from '@lvce-editor/rpc-registry'
import * as Chat from '../src/parts/TestFrameWorkComponentChat/TestFrameWorkComponentChat.ts'

test('handleChatListContextMenu', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Chat.handleChatListContextMenu'() {
      return undefined
    },
  })
  await Chat.handleChatListContextMenu(10, 20)
  expect(mockRpc.invocations).toStrictEqual([['Chat.handleChatListContextMenu', 10, 20]])
})

test('handleClickBack', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Chat.handleClickBack'() {
      return undefined
    },
  })
  await Chat.handleClickBack()
  expect(mockRpc.invocations).toStrictEqual([['Chat.handleClickBack']])
})

test('handleClickSettings', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Chat.handleClickSettings'() {
      return undefined
    },
  })
  await Chat.handleClickSettings()
  expect(mockRpc.invocations).toStrictEqual([['Chat.handleClickSettings']])
})

test('setNewChatModelPickerEnabled', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Chat.setNewChatModelPickerEnabled'() {
      return undefined
    },
  })
  await Chat.setNewChatModelPickerEnabled(true)
  expect(mockRpc.invocations).toStrictEqual([['Chat.setNewChatModelPickerEnabled', true]])
})

test('openAgentModePicker', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Chat.openAgentModePicker'() {
      return undefined
    },
  })
  await Chat.openAgentModePicker()
  expect(mockRpc.invocations).toStrictEqual([['Chat.openAgentModePicker']])
})

test('selectIndex', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Chat.selectIndex'() {
      return undefined
    },
  })
  await Chat.selectIndex(3)
  expect(mockRpc.invocations).toStrictEqual([['Chat.selectIndex', 3]])
})

test('handleClickClose', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Chat.handleClickClose'() {
      return undefined
    },
  })
  await Chat.handleClickClose()
  expect(mockRpc.invocations).toStrictEqual([['Chat.handleClickClose']])
})

test('handleClickNew', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Chat.handleClickNew'() {
      return undefined
    },
  })
  await Chat.handleClickNew()
  expect(mockRpc.invocations).toStrictEqual([['Chat.handleClickNew']])
})

test('enterNewLine', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Chat.enterNewLine'() {
      return undefined
    },
  })
  await Chat.enterNewLine()
  expect(mockRpc.invocations).toStrictEqual([['Chat.enterNewLine']])
})

test('show', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Chat.reset'() {
      return undefined
    },
    'Layout.showSecondarySideBar'() {
      return undefined
    },
  })
  await Chat.show()
  expect(mockRpc.invocations).toStrictEqual([['Layout.showSecondarySideBar'], ['Chat.reset']])
})

test('getSelectedSessionId', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Chat.getSelectedSessionId'() {
      return 'session-1'
    },
  })
  const result = await Chat.getSelectedSessionId()
  expect(result).toBe('session-1')
  expect(mockRpc.invocations).toStrictEqual([['Chat.getSelectedSessionId']])
})

test('handleInput', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Chat.handleInput'() {
      return undefined
    },
  })
  await Chat.handleInput('hello')
  expect(mockRpc.invocations).toStrictEqual([['Chat.handleInput', 'composer', 'hello', 'script']])
})

test('handleDropFiles', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Chat.handleDropFiles'() {
      return undefined
    },
  })
  const file = {
    file: new File(['content'], 'test.txt', { type: 'text/plain' }),
    id: 1,
  }
  await Chat.handleDropFiles(file)
  expect(mockRpc.invocations).toStrictEqual([['Chat.handleDropFiles', 'composer-drop-target', [file]]])
})

test('handleClickSessionDebug', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Chat.handleClickSessionDebug'() {
      return undefined
    },
  })
  await Chat.handleClickSessionDebug()
  expect(mockRpc.invocations).toStrictEqual([['Chat.handleClickSessionDebug']])
})

test('handleChatHeaderContextMenu', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Chat.handleChatHeaderContextMenu'() {
      return undefined
    },
  })
  await Chat.handleChatHeaderContextMenu()
  expect(mockRpc.invocations).toStrictEqual([['Chat.handleChatHeaderContextMenu', 0, 0]])
})

test('reset', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Chat.reset'() {
      return undefined
    },
  })
  await Chat.reset()
  expect(mockRpc.invocations).toStrictEqual([['Chat.reset']])
})

test('mockOpenApiStreamFinish', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Chat.mockOpenApiStreamFinish'() {
      return undefined
    },
  })
  await Chat.mockOpenApiStreamFinish()
  expect(mockRpc.invocations).toStrictEqual([['Chat.mockOpenApiStreamFinish']])
})

test('mockOpenApiStreamPushChunk', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Chat.mockOpenApiStreamPushChunk'() {
      return undefined
    },
  })
  await Chat.mockOpenApiStreamPushChunk('chunk-1')
  expect(mockRpc.invocations).toStrictEqual([['Chat.mockOpenApiStreamPushChunk', 'chunk-1']])
})

test('handleSubmit', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Chat.handleSubmit'() {
      return undefined
    },
  })
  await Chat.handleSubmit()
  expect(mockRpc.invocations).toStrictEqual([['Chat.handleSubmit']])
})

test('setStreamingEnabled', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Chat.setStreamingEnabled'() {
      return undefined
    },
  })
  await Chat.setStreamingEnabled(true)
  expect(mockRpc.invocations).toStrictEqual([['Chat.setStreamingEnabled', true]])
})

test('useMockApi', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Chat.useMockApi'() {
      return undefined
    },
  })
  await Chat.useMockApi()
  expect(mockRpc.invocations).toStrictEqual([['Chat.useMockApi', true]])
})

test('registerMockResponse', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Chat.registerMockResponse'() {
      return undefined
    },
  })
  const options = {
    text: 'response text',
  }
  await Chat.registerMockResponse(options)
  expect(mockRpc.invocations).toStrictEqual([['Chat.registerMockResponse', options]])
})

test('setAuthEnabled', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Chat.setAuthEnabled'() {
      return undefined
    },
  })
  await Chat.setAuthEnabled(false)
  expect(mockRpc.invocations).toStrictEqual([['Chat.setAuthEnabled', false]])
})

test('mockBackendAuthResponse', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Chat.mockBackendAuthResponse'() {
      return undefined
    },
  })
  const response = {
    ok: true,
  }
  await Chat.mockBackendAuthResponse(response)
  expect(mockRpc.invocations).toStrictEqual([['Chat.mockBackendAuthResponse', response]])
})

test('mockOpenApiRequestGetAll', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Chat.mockOpenApiRequestGetAll'() {
      return [{ id: 1 }]
    },
  })
  const result = await Chat.mockOpenApiRequestGetAll()
  expect(result).toStrictEqual([{ id: 1 }])
  expect(mockRpc.invocations).toStrictEqual([['Chat.mockOpenApiRequestGetAll']])
})

test('rerender', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Chat.rerender'() {
      return undefined
    },
  })
  await Chat.rerender()
  expect(mockRpc.invocations).toStrictEqual([['Chat.rerender']])
})

test('mockOpenApiRequestReset', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Chat.mockOpenApiRequestReset'() {
      return undefined
    },
  })
  await Chat.mockOpenApiRequestReset()
  expect(mockRpc.invocations).toStrictEqual([['Chat.mockOpenApiRequestReset']])
})

test('mockOpenApiStreamReset', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Chat.mockOpenApiStreamReset'() {
      return undefined
    },
  })
  await Chat.mockOpenApiStreamReset()
  expect(mockRpc.invocations).toStrictEqual([['Chat.mockOpenApiStreamReset']])
})

test('handleClickDelete', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Chat.handleClickDelete'() {
      return undefined
    },
  })
  await Chat.handleClickDelete()
  expect(mockRpc.invocations).toStrictEqual([['Chat.handleClickDelete']])
})

test('handleContextMenuChatImageAttachment', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Chat.handleContextMenuChatImageAttachment'() {
      return undefined
    },
  })
  await Chat.handleContextMenuChatImageAttachment('attachment-1', 10, 20)
  expect(mockRpc.invocations).toStrictEqual([['Chat.handleContextMenuChatImageAttachment', 'attachment-1', 10, 20]])
})

test('deleteSessionAtIndex', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Chat.deleteSessionAtIndex'() {
      return undefined
    },
  })
  await Chat.deleteSessionAtIndex(2)
  expect(mockRpc.invocations).toStrictEqual([['Chat.deleteSessionAtIndex', 2]])
})

test('handleModelChange', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Chat.handleModelChange'() {
      return undefined
    },
  })
  await Chat.handleModelChange('gpt-5.3-codex')
  expect(mockRpc.invocations).toStrictEqual([['Chat.handleModelChange', 'gpt-5.3-codex']])
})

test('handleModelInputBlur', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Chat.handleModelInputBlur'() {
      return undefined
    },
  })
  const result = await Chat.handleModelInputBlur()
  expect(result).toBeUndefined()
  expect(mockRpc.invocations).toStrictEqual([['Chat.handleModelInputBlur']])
})

test('handleInputPaste', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Chat.handleInputPaste'() {
      return undefined
    },
  })
  await Chat.handleInputPaste()
  expect(mockRpc.invocations).toStrictEqual([['Chat.handleInputPaste']])
})

test('handleInputCopy', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Chat.handleInputCopy'() {
      return undefined
    },
  })
  await Chat.handleInputCopy()
  expect(mockRpc.invocations).toStrictEqual([['Chat.handleInputCopy']])
})

test('handleInputCut', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Chat.handleInputCut'() {
      return undefined
    },
  })
  await Chat.handleInputCut()
  expect(mockRpc.invocations).toStrictEqual([['Chat.handleInputCut']])
})

test('clearInput', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Chat.clearInput'() {
      return undefined
    },
  })
  await Chat.clearInput()
  expect(mockRpc.invocations).toStrictEqual([['Chat.clearInput']])
})

test('mockOpenAiResponse', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Chat.mockOpenAiResponse'() {
      return undefined
    },
  })
  const options = {
    status: 200,
    value: { id: 'response-1' },
  }
  const result = await Chat.mockOpenAiResponse(options)
  expect(result).toBeUndefined()
  expect(mockRpc.invocations).toStrictEqual([['Chat.mockOpenAiResponse', options]])
})

test('handleInputFocus', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Chat.handleInputFocus'() {
      return undefined
    },
  })
  const result = await Chat.handleInputFocus()
  expect(result).toBeUndefined()
  expect(mockRpc.invocations).toStrictEqual([['Chat.handleInputFocus', 'chat-list']])
})

test('chatListFocusPrevious', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Chat.chatListFocusPrevious'() {
      return undefined
    },
  })
  const result = await Chat.chatListFocusPrevious()
  expect(result).toBeUndefined()
  expect(mockRpc.invocations).toStrictEqual([['Chat.chatListFocusPrevious']])
})

test('chatListFocusFirst', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Chat.chatListFocusFirst'() {
      return undefined
    },
  })
  const result = await Chat.chatListFocusFirst()
  expect(result).toBeUndefined()
  expect(mockRpc.invocations).toStrictEqual([['Chat.chatListFocusFirst']])
})

test('chatListFocusLast', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Chat.chatListFocusLast'() {
      return undefined
    },
  })
  const result = await Chat.chatListFocusLast()
  expect(result).toBeUndefined()
  expect(mockRpc.invocations).toStrictEqual([['Chat.chatListFocusLast']])
})

test('chatListFocusNext', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Chat.chatListFocusNext'() {
      return undefined
    },
  })
  const result = await Chat.chatListFocusNext()
  expect(result).toBeUndefined()
  expect(mockRpc.invocations).toStrictEqual([['Chat.chatListFocusNext']])
})

test('setNowForTest', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Chat.setNowForTest'() {
      return undefined
    },
  })
  const result = await Chat.setNowForTest(123)
  expect(result).toBeUndefined()
  expect(mockRpc.invocations).toStrictEqual([['Chat.setNowForTest', 123]])
})

test('getAuthState', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Chat.getAuthState'() {
      return {
        authenticated: true,
      }
    },
  })
  const result = await Chat.getAuthState()
  expect(result).toStrictEqual({
    authenticated: true,
  })
  expect(mockRpc.invocations).toStrictEqual([['Chat.getAuthState']])
})

test('setReasoningPickerEnabled', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Chat.setReasoningPickerEnabled'() {
      return undefined
    },
  })
  await Chat.setReasoningPickerEnabled(true)
  expect(mockRpc.invocations).toStrictEqual([['Chat.setReasoningPickerEnabled', true]])
})

test('setReasoningEffort', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Chat.setReasoningEffort'() {
      return undefined
    },
  })
  await Chat.setReasoningEffort('high')
  expect(mockRpc.invocations).toStrictEqual([['Chat.setReasoningEffort', 'high']])
})

test('setBackendUrl', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Chat.setBackendUrl'() {
      return undefined
    },
  })
  await Chat.setBackendUrl('http://localhost:3000')
  expect(mockRpc.invocations).toStrictEqual([['Chat.setBackendUrl', 'http://localhost:3000']])
})

test('setScrollDownButtonEnabled', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Chat.setScrollDownButtonEnabled'() {
      return undefined
    },
  })
  await Chat.setScrollDownButtonEnabled(false)
  expect(mockRpc.invocations).toStrictEqual([['Chat.setScrollDownButtonEnabled', false]])
})

test('showComposerAttachmentPreviewOverlay', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Chat.showComposerAttachmentPreviewOverlay'() {
      return undefined
    },
  })
  await Chat.showComposerAttachmentPreviewOverlay('attachment-1')
  expect(mockRpc.invocations).toStrictEqual([['Chat.showComposerAttachmentPreviewOverlay', 'attachment-1']])
})

test('handleErrorComposerAttachmentPreviewOverlay', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Chat.handleErrorComposerAttachmentPreviewOverlay'() {
      return undefined
    },
  })
  const result = await Chat.handleErrorComposerAttachmentPreviewOverlay()
  expect(result).toBeUndefined()
  expect(mockRpc.invocations).toStrictEqual([['Chat.handleErrorComposerAttachmentPreviewOverlay']])
})

test('handleMessagesScroll', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Chat.handleMessagesScroll'() {
      return undefined
    },
  })
  await Chat.handleMessagesScroll(1, 10, 20)
  expect(mockRpc.invocations).toStrictEqual([['Chat.handleMessagesScroll', 1, 10, 20]])
})

test('openMockSession', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Chat.openMockSession'() {
      return undefined
    },
  })
  const messages = [{ content: 'hello', role: 'user' }]
  await Chat.openMockSession('session-1', messages)
  expect(mockRpc.invocations).toStrictEqual([['Chat.openMockSession', 'session-1', messages]])
})

test('mockBackendSetHttpErrorResponse', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Chat.mockBackendSetHttpErrorResponse'() {
      return undefined
    },
  })
  const response = {
    code: 'unauthorized',
    error: 'Unauthorized',
    statusCode: 401,
  }
  await Chat.mockBackendSetHttpErrorResponse(response)
  expect(mockRpc.invocations).toStrictEqual([['Chat.mockBackendSetHttpErrorResponse', 401, response]])
})

test('openGitBranchPicker', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Chat.openGitBranchPicker'() {
      return undefined
    },
  })
  await Chat.openGitBranchPicker()
  expect(mockRpc.invocations).toStrictEqual([['Chat.openGitBranchPicker']])
})

test('closeGitBranchPicker', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Chat.closeGitBranchPicker'() {
      return undefined
    },
  })
  await Chat.closeGitBranchPicker()
  expect(mockRpc.invocations).toStrictEqual([['Chat.closeGitBranchPicker']])
})

test('setSearchEnabled', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Chat.setSearchEnabled'() {
      return undefined
    },
  })
  await Chat.setSearchEnabled(true)
  expect(mockRpc.invocations).toStrictEqual([['Chat.setSearchEnabled', true]])
})

test('openModelPicker', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Chat.openModelPicker'() {
      return undefined
    },
  })
  await Chat.openModelPicker()
  expect(mockRpc.invocations).toStrictEqual([['Chat.openModelPicker']])
})

test('handleModelPickerInput', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Chat.handleInput'() {
      return undefined
    },
  })
  await Chat.handleModelPickerInput('gpt')
  expect(mockRpc.invocations).toStrictEqual([['Chat.handleInput', 'model-picker-search', 'gpt']])
})

test('mockOpenApiSetResponse', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Chat.mockOpenApiSetResponse'() {
      return undefined
    },
  })
  const items = [
    {
      text: 'hello',
    },
  ]
  await Chat.mockOpenApiSetResponse(items)
  expect(mockRpc.invocations).toStrictEqual([['Chat.mockOpenApiSetResponse', items]])
})

test('setAddContextButtonEnabled', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Chat.setAddContextButtonEnabled'() {
      return undefined
    },
  })
  await Chat.setAddContextButtonEnabled(false)
  expect(mockRpc.invocations).toStrictEqual([['Chat.setAddContextButtonEnabled', false]])
})

test('setQuestionToolEnabled', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Chat.setQuestionToolEnabled'() {
      return undefined
    },
  })
  await Chat.setQuestionToolEnabled(true)
  expect(mockRpc.invocations).toStrictEqual([['Chat.setQuestionToolEnabled', true]])
})

test('handleClickFileName', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Chat.handleClickFileName'() {
      return undefined
    },
  })
  await Chat.handleClickFileName('src/test.ts')
  expect(mockRpc.invocations).toStrictEqual([['Chat.handleClickFileName', 'src/test.ts']])
})

test('handleProjectListContextMenu', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Chat.handleProjectListContextMenu'() {
      return undefined
    },
  })
  await Chat.handleProjectListContextMenu(5, 10, 20)
  expect(mockRpc.invocations).toStrictEqual([['Chat.handleProjectListContextMenu', 5, 10, 20]])
})

test('handleAgentModeChange', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Chat.handleAgentModeChange'() {
      return undefined
    },
  })
  const result = await Chat.handleAgentModeChange('agent')
  expect(result).toBeUndefined()
  expect(mockRpc.invocations).toStrictEqual([['Chat.handleAgentModeChange', 'agent']])
})

test('setUseOwnBackend', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Chat.setUseOwnBackend'() {
      return undefined
    },
  })
  await Chat.setUseOwnBackend(true)
  expect(mockRpc.invocations).toStrictEqual([['Chat.setUseOwnBackend', true]])
})

test('shouldHaveComposerSelection', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Chat.getComposerSelection'() {
      return {
        end: 5,
        start: 2,
      }
    },
  })
  await Chat.shouldHaveComposerSelection(2, 5)
  expect(mockRpc.invocations).toStrictEqual([['Chat.getComposerSelection']])
})

test('shouldHaveComposerSelection throws for mismatched selection', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Chat.getComposerSelection'() {
      return {
        end: 4,
        start: 1,
      }
    },
  })
  await expect(Chat.shouldHaveComposerSelection(2, 5)).rejects.toThrow('Expected selection to be { start: 2, end: 5 }, but got { start: 1, end: 4 }')
  expect(mockRpc.invocations).toStrictEqual([['Chat.getComposerSelection']])
})

test('openDebugView', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Chat.openDebugView'() {
      return undefined
    },
  })
  const result = await Chat.openDebugView()
  expect(result).toBeUndefined()
  expect(mockRpc.invocations).toStrictEqual([['Chat.openDebugView']])
})

test('setShowChatListTime', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Chat.setShowChatListTime'() {
      return {
        changed: true,
      }
    },
  })
  const result = await Chat.setShowChatListTime(true)
  expect(result).toStrictEqual({
    changed: true,
  })
  expect(mockRpc.invocations).toStrictEqual([['Chat.setShowChatListTime', true]])
})
