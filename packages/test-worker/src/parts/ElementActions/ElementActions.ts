import type { IElementAction } from '../IElementAction/IElementAction.ts'
import * as DomEventType from '../DomEventType/DomEventType.ts'

const dispatchEvent = (eventType: string, options: unknown): IElementAction => {
  return {
    constructor: 'MouseEvent',
    eventType,
    options,
    type: 'dispatch',
  }
}

export const mouseEvent = (eventType: string, options: unknown): IElementAction => {
  return dispatchEvent(eventType, options)
}

export const mouseDown = (options: unknown): readonly IElementAction[] => {
  return [mouseEvent(DomEventType.MouseDown, options)]
}

export const mouseUp = (options: unknown): readonly IElementAction[] => {
  return [mouseEvent(DomEventType.MouseUp, options)]
}

const contextMenu = (options: unknown): readonly IElementAction[] => {
  return [mouseEvent(DomEventType.ContextMenu, options)]
}

export const click = (options: { readonly button?: number }): readonly IElementAction[] => {
  const actions: IElementAction[] = [...mouseDown(options), mouseEvent(DomEventType.Click, options), ...mouseUp(options)]
  if (options.button === 2 /* right */) {
    actions.push(...contextMenu(options))
  }
  return actions
}

export const hover = (options: unknown): readonly IElementAction[] => {
  return [mouseEvent(DomEventType.MouseEnter, options)]
}

export const type = (options: unknown): readonly IElementAction[] => {
  return [
    {
      constructor: '',
      eventType: '',
      options,
      type: 'type',
    },
  ]
}

export const keyboardEvent = (eventType: string, options: unknown): IElementAction => {
  return dispatchEvent(eventType, options)
}

export const keyDown = (options: unknown): readonly IElementAction[] => {
  return [keyboardEvent(DomEventType.KeyDown, options)]
}

export const keyUp = (options: unknown): readonly IElementAction[] => {
  return [keyboardEvent(DomEventType.KeyUp, options)]
}
