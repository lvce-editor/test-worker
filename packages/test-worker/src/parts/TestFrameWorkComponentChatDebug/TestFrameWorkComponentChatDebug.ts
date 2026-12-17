import { assertPayloadMatches } from '../AssertPayloadMatches/AssertPayloadMatches.ts'
import { ChatDebugShouldHavePayloadError } from '../ChatDebugShouldHavePayloadError/ChatDebugShouldHavePayloadError.ts'
import * as DirectViewWorker from '../DirectViewWorker/DirectViewWorker.ts'

export interface ChatDebugEvent {
  readonly [key: string]: unknown
}

export type ChatDebugInputName =
  | 'closeDetails'
  | 'eventCategoryFilter'
  | 'filter'
  | 'showEventStreamFinishedEvents'
  | 'showInputEvents'
  | 'showResponsePartEvents'
  | 'timelineRangePreset'
  | 'useDevtoolsLayout'

export const open = async (sessionId: string): Promise<void> => {
  await DirectViewWorker.invoke('MainArea', 'Main.openUri', `chat-debug://${sessionId}`)
}

export interface OpenChatDebugOptions {
  readonly events?: readonly ChatDebugEvent[]
  readonly sessionId: string
  readonly useDevtoolsLayout: boolean
}

export const open2 = async ({ events, sessionId, useDevtoolsLayout }: OpenChatDebugOptions): Promise<void> => {
  await DirectViewWorker.invoke('MainArea', 'Main.openUri', `chat-debug://${sessionId}`)
  if (events) {
    await setEvents(events)
  }
  if (useDevtoolsLayout) {
    await handleInput('useDevtoolsLayout', '', true)
  }
}

export const handleTimelineDoubleClick = async (): Promise<void> => {
  await DirectViewWorker.invoke('ChatDebug', 'ChatDebug.handleTimelineDoubleClick')
}

export const setEvents = async (events: readonly ChatDebugEvent[]): Promise<void> => {
  await DirectViewWorker.invoke('ChatDebug', 'ChatDebug.setEvents', events)
}

export const toggleHeadersSection = async (sectionId: string): Promise<void> => {
  await DirectViewWorker.invoke('ChatDebug', 'ChatDebug.handleInput', 'toggleHeadersSection', sectionId, false)
}

export const setIndexedDbSupportForTest = async (supported: boolean): Promise<void> => {
  await DirectViewWorker.invoke('ChatDebug', 'ChatDebug.setIndexedDbSupportForTest', supported)
}

export const handleRootContextMenu = async (): Promise<void> => {
  await DirectViewWorker.invoke('ChatDebug', 'ChatDebug.handleRootContextMenu')
}

export const resetIndexedDbSupportForTest = async (): Promise<void> => {
  await DirectViewWorker.invoke('ChatDebug', 'ChatDebug.setIndexedDbSupportForTest')
}

export const selectEventRow = async (index: number): Promise<void> => {
  await DirectViewWorker.invoke('ChatDebug', 'ChatDebug.handleEventRowClick', String(index))
}

const getActualPayload = (error: unknown): unknown => {
  if (!error || typeof error !== 'object') {
    return undefined
  }
  if ('actualPayload' in error) {
    return error.actualPayload
  }
  if ('actual' in error) {
    return error.actual
  }
  return undefined
}

const useNewPayload = false

export const shouldHavePayload = async (expectedPayload: unknown): Promise<void> => {
  // eslint-disable-next-line @typescript-eslint/no-unnecessary-condition -- feature flag for switching to shouldHavePayload2
  if (useNewPayload) {
    return shouldHavePayload2(expectedPayload)
  }
  try {
    await DirectViewWorker.invoke('ChatDebug', 'ChatDebug.shouldHavePayload', expectedPayload)
  } catch (error) {
    const actualPayload = getActualPayload(error)
    throw new ChatDebugShouldHavePayloadError(expectedPayload, actualPayload, error)
  }
}

export const shouldHavePayload2 = async (expectedPayload: unknown): Promise<void> => {
  const actualPayload = await DirectViewWorker.invoke('ChatDebug', 'ChatDebug.getPayload')

  try {
    assertPayloadMatches(actualPayload, expectedPayload, 'payload')
  } catch (error) {
    throw new ChatDebugShouldHavePayloadError(expectedPayload, actualPayload, error)
  }
}
export const shouldHaveResponse = async (expectedPayload: unknown): Promise<void> => {
  const actualPayload = await DirectViewWorker.invoke('ChatDebug', 'ChatDebug.getResponse')
  try {
    assertPayloadMatches(actualPayload, expectedPayload, 'response')
  } catch (error) {
    // TODO maybe rename class
    throw new ChatDebugShouldHavePayloadError(expectedPayload, actualPayload, error)
  }
}

export const handleInput = async (name: ChatDebugInputName, value: string, checked: boolean): Promise<void> => {
  await DirectViewWorker.invoke('ChatDebug', 'ChatDebug.handleInput', name, value, checked)
}

export const useDevtoolsLayout = async (): Promise<void> => {
  await handleInput('useDevtoolsLayout', '', true)
}

export const handleHeaderContextMenu = async (x: number, y: number): Promise<void> => {
  await DirectViewWorker.invoke('ChatDebug', 'ChatDebug.handleHeaderContextMenu', x, y)
}

export const setFilter = async (value: string): Promise<void> => {
  await handleInput('filter', value, false)
}

export const handlePreviewTextPointerDown = async (x: number, y: number): Promise<void> => {
  await DirectViewWorker.invoke('ChatDebug', 'ChatDebug.handlePreviewTextPointerDown', x, y)
}

export const setEventCategoryFilter = async (value: string): Promise<void> => {
  await handleInput('eventCategoryFilter', value, false)
}

export const setTimelineRangePreset = async (value: string): Promise<void> => {
  await handleInput('timelineRangePreset', value, false)
}

export const setShowInputEvents = async (enabled: boolean): Promise<void> => {
  await handleInput('showInputEvents', '', enabled)
}

export const setShowResponsePartEvents = async (enabled: boolean): Promise<void> => {
  await handleInput('showResponsePartEvents', '', enabled)
}

export const handleTableFocus = async (): Promise<void> => {
  await DirectViewWorker.invoke('ChatDebug', 'ChatDebug.handleTableFocus')
}

export const setShowEventStreamFinishedEvents = async (enabled: boolean): Promise<void> => {
  await handleInput('showEventStreamFinishedEvents', '', enabled)
}

export const closeDetails = async (): Promise<void> => {
  await handleInput('closeDetails', 'close', false)
}

export const openTab = async (id: string): Promise<void> => {
  await DirectViewWorker.invoke('ChatDebug', 'ChatDebug.handleInput', 'detailTab', id, false)
}

export const openTabPreview = async (): Promise<void> => {
  await openTab('preview')
}

export const openTabPayload = async (): Promise<void> => {
  await openTab('payload')
}

export const openTabResponse = async (): Promise<void> => {
  await openTab('response')
}

export const handleTimelinePointerDown = async (name: string, x: number, y: number): Promise<void> => {
  await DirectViewWorker.invoke('ChatDebug', 'ChatDebug.handleTimelinePointerDown', name, x, y)
}

export const handleTimelinePointerMove = async (x: number): Promise<void> => {
  await DirectViewWorker.invoke('ChatDebug', 'ChatDebug.handleTimelinePointerMove', x)
}

export const handleTimelinePointerUp = async (x: number): Promise<void> => {
  await DirectViewWorker.invoke('ChatDebug', 'ChatDebug.handleTimelinePointerUp', x)
}

export const openTabTokens = async (): Promise<void> => {
  await openTab('tokens')
}

export const openTabTiming = async (): Promise<void> => {
  await openTab('timing')
}

export const openTabHeaders = async (): Promise<void> => {
  await openTab('headers')
}

export const setSessionId = async (sessionId: string): Promise<void> => {
  await DirectViewWorker.invoke('ChatDebug', 'ChatDebug.setSessionId', sessionId)
}

export const appendStoredEventForTest = async (event: unknown): Promise<void> => {
  await DirectViewWorker.invoke('ChatDebug', 'ChatDebug.appendStoredEventForTest', event)
}

export const handleClickRefresh = async (): Promise<void> => {
  await DirectViewWorker.invoke('ChatDebug', 'ChatDebug.handleClickRefresh')
}

type ChatDebugCategoryId = 'tools' | 'network'

export const handleEventCategoryFilter = async (filter: ChatDebugCategoryId): Promise<void> => {
  await DirectViewWorker.invoke('ChatDebug', 'ChatDebug.handleEventCategoryFilter', filter)
}

export const handleTableBodyContextMenu = async (x: number, y: number): Promise<void> => {
  await DirectViewWorker.invoke('ChatDebug', 'ChatDebug.handleTableBodyContextMenu', x, y)
}
