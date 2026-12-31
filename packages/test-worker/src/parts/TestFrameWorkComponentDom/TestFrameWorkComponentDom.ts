import type { ILocatorExternal } from '../ILocatorExternal/ILocatorExternal.ts'
import type { ILocatorInternal } from '../ILocatorInternal/ILocatorInternal.ts'
import type { JsPropertyValue } from '../JsPropertyValue/JsPropertyValue.ts'
import * as ConditionType from '../ConditionType/ConditionType.ts'
import * as GetConditionLocator from '../GetConditionLocator/GetConditionLocator.ts'
import { locatorInvoke } from '../LocatorInvoke/LocatorInvoke.ts'
import { printLocator } from '../PrintLocator/PrintLocator.ts'

// Test API locators are typed as external handles; they carry the internal selector at runtime, as in Expect.
type DomLocator = ILocatorExternal | ILocatorInternal

export interface ElementBounds {
  readonly height: number
  readonly width: number
  readonly x: number
  readonly y: number
}

// Layout values come from offsetLeft/offsetTop/offsetWidth/offsetHeight.
// x and y are relative to the element's offsetParent, as in the existing offset-based assertions.
const getNumericJsProperty = async (domLocator: DomLocator, key: string): Promise<number> => {
  const locator = domLocator as ILocatorInternal
  const conditionLocator = GetConditionLocator.getConditionLocator(locator)
  const { actual, wasFound } = await locatorInvoke<{ readonly actual?: JsPropertyValue; readonly wasFound: boolean }>(
    locator,
    'TestFrameWork.checkConditionError',
    ConditionType.ToHaveJSProperty,
    conditionLocator,
    { key },
  )
  const locatorString = printLocator(locator)
  if (!wasFound) {
    throw new Error(`expected ${locatorString} to have js property ${key} but element was not found`)
  }
  if (typeof actual !== 'number' || !Number.isFinite(actual)) {
    throw new TypeError(`expected ${locatorString} to have numeric js property ${key} but was ${actual}`)
  }
  return actual
}

export const getElementX = async (locator: DomLocator): Promise<number> => {
  return getNumericJsProperty(locator, 'offsetLeft')
}

export const getElementY = async (locator: DomLocator): Promise<number> => {
  return getNumericJsProperty(locator, 'offsetTop')
}

export const getElementWidth = async (locator: DomLocator): Promise<number> => {
  return getNumericJsProperty(locator, 'offsetWidth')
}

export const getElementHeight = async (locator: DomLocator): Promise<number> => {
  return getNumericJsProperty(locator, 'offsetHeight')
}

export const getElementBounds = async (locator: DomLocator): Promise<ElementBounds> => {
  const [x, y, width, height] = await Promise.all([getElementX(locator), getElementY(locator), getElementWidth(locator), getElementHeight(locator)])
  return { height, width, x, y }
}
