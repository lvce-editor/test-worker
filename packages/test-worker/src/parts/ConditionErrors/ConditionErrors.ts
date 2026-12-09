import type { ILocatorInternal } from '../ILocatorInternal/ILocatorInternal.ts'
import type { JsPropertyValue } from '../JsPropertyValue/JsPropertyValue.ts'
import * as ConditionType from '../ConditionType/ConditionType.ts'
import * as GetConditionLocator from '../GetConditionLocator/GetConditionLocator.ts'
import { locatorInvoke } from '../LocatorInvoke/LocatorInvoke.ts'
import { printLocator } from '../PrintLocator/PrintLocator.ts'
import { stringifyString } from '../StringifyString/StringifyString.ts'

export const toBeVisible = (locator: ILocatorInternal): string => {
  return `expected selector to be visible ${printLocator(locator)}`
}

export const toHaveValue = (
  locator: ILocatorInternal,
  {
    value,
  }: {
    readonly value: string
  },
): string => {
  return `expected selector ${printLocator(locator)} to have value ${stringifyString(value)}`
}

export const toHaveText = async (locator: ILocatorInternal, options: { readonly text: string }): Promise<string> => {
  const locatorString = printLocator(locator)
  const conditionLocator = GetConditionLocator.getConditionLocator(locator)
  const { actual, wasFound } = await locatorInvoke<{ readonly actual?: string | number; readonly wasFound: boolean }>(
    locator,
    'TestFrameWork.checkConditionError',
    ConditionType.ToHaveText,
    conditionLocator,
    options,
  )
  const { text } = options
  if (!wasFound) {
    return `expected selector ${locatorString} to have text "${text}" element was not found`
  }
  return `expected selector ${locatorString} to have text "${text}" but was "${actual}"`
}

export const toContainText = async (locator: ILocatorInternal, options: { readonly text: string }): Promise<string> => {
  const locatorString = printLocator(locator)
  const conditionLocator = GetConditionLocator.getConditionLocator(locator)
  const { actual, wasFound } = await locatorInvoke<{ readonly actual?: string | number; readonly wasFound: boolean }>(
    locator,
    'TestFrameWork.checkConditionError',
    ConditionType.ToContainText,
    conditionLocator,
    options,
  )
  const { text } = options
  if (!wasFound) {
    return `expected selector ${locatorString} to contain text "${text}" element was not found`
  }
  return `expected selector ${locatorString} to contain text "${text}" but was "${actual}"`
}

export const toHaveAttribute = async (
  locator: ILocatorInternal,
  options: {
    readonly key: string
    readonly value: string
  },
): Promise<string> => {
  const locatorString = printLocator(locator)
  const conditionLocator = GetConditionLocator.getConditionLocator(locator)
  const { actual, wasFound } = await locatorInvoke<{ readonly actual?: string | number; readonly wasFound: boolean }>(
    locator,
    'TestFrameWork.checkConditionError',
    ConditionType.ToHaveAttribute,
    conditionLocator,
    options,
  )
  const { key, value } = options
  if (!wasFound) {
    return `expected ${locatorString} to have attribute ${key} ${value} but element was not found`
  }
  return `expected ${locatorString} to have attribute ${key} ${value} but was ${actual}`
}

export const toHaveCount = async (
  locator: ILocatorInternal,
  {
    count,
  }: {
    readonly count: number
  },
): Promise<string> => {
  const locatorString = printLocator(locator)
  const conditionLocator = GetConditionLocator.getConditionLocator(locator)
  const { actual } = await locatorInvoke<{ readonly actual?: string | number; readonly wasFound: boolean }>(
    locator,
    'TestFrameWork.checkConditionError',
    ConditionType.ToHaveCount,
    conditionLocator,
  )
  return `expected ${locatorString} to have count ${count} but was ${actual}`
}

export const toBeFocused = async (locator: ILocatorInternal): Promise<string> => {
  const locatorString = printLocator(locator)
  const conditionLocator = GetConditionLocator.getConditionLocator(locator)
  const { actual } = await locatorInvoke<{ readonly actual?: string | number; readonly wasFound: boolean }>(
    locator,
    'TestFrameWork.checkConditionError',
    ConditionType.ToBeFocused,
    conditionLocator,
  )
  return `expected ${locatorString} to be focused but active element is ${actual}`
}

export const toHaveClass = async (
  locator: ILocatorInternal,
  options: {
    readonly className: string
  },
): Promise<string> => {
  const locatorString = printLocator(locator)
  const conditionLocator = GetConditionLocator.getConditionLocator(locator)
  const { wasFound } = await locatorInvoke<{ readonly actual?: string | number; readonly wasFound: boolean }>(
    locator,
    'TestFrameWork.checkConditionError',
    ConditionType.ToHaveClass,
    conditionLocator,
    options,
  )
  const { className } = options
  if (!wasFound) {
    return `expected ${locatorString} to have class ${className} but element was not found`
  }
  return `expected ${locatorString} to have class ${className}`
}

export const toHaveId = async (
  locator: ILocatorInternal,
  options: {
    readonly id: string
  },
): Promise<string> => {
  const conditionLocator = GetConditionLocator.getConditionLocator(locator)
  const { actual, wasFound } = await locatorInvoke<{ readonly actual?: string | number; readonly wasFound: boolean }>(
    locator,
    'TestFrameWork.checkConditionError',
    ConditionType.ToHaveId,
    conditionLocator,
    options,
  )
  const locatorString = printLocator(locator)
  const { id } = options
  if (!wasFound) {
    return `expected ${locatorString} to have id ${id} but element was not found`
  }
  return `expected ${locatorString} to have id ${id} but was ${actual}`
}

export const toBeHidden = (locator: ILocatorInternal): string => {
  const locatorString = printLocator(locator)
  return `expected ${locatorString} to be hidden`
}

export const toHaveCss = async (
  locator: ILocatorInternal,
  options: {
    readonly key: string
    readonly value: string
  },
): Promise<string> => {
  const conditionLocator = GetConditionLocator.getConditionLocator(locator)
  const { actual, wasFound } = await locatorInvoke<{ readonly actual?: string | number; readonly wasFound: boolean }>(
    locator,
    'TestFrameWork.checkConditionError',
    ConditionType.ToHaveCss,
    conditionLocator,
    options,
  )
  const locatorString = printLocator(locator)
  const { key, value } = options
  if (!wasFound) {
    return `expected ${locatorString} to have css ${key} ${value} but element was not found`
  }
  return `expected ${locatorString} to have css ${key} ${value} but was ${actual}`
}

export const toHaveJSProperty = async (
  locator: ILocatorInternal,
  options: {
    readonly key: string
    readonly value: JsPropertyValue
  },
): Promise<string> => {
  const conditionLocator = GetConditionLocator.getConditionLocator(locator)
  const { actual, wasFound } = await locatorInvoke<{ readonly actual?: JsPropertyValue; readonly wasFound: boolean }>(
    locator,
    'TestFrameWork.checkConditionError',
    ConditionType.ToHaveJSProperty,
    conditionLocator,
    options,
  )
  const locatorString = printLocator(locator)
  const { key, value } = options
  if (!wasFound) {
    return `expected ${locatorString} to have js property ${key} ${value} but element was not found`
  }
  return `expected ${locatorString} to have js property ${key} ${value} but was ${actual}`
}
