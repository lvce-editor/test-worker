import type { JsPropertyValue } from '../JsPropertyValue/JsPropertyValue.ts'

export interface LocatorExpect {
  /**
  @internal
  */
  readonly checkMultiElementCondition: (conditionType: number, options: unknown) => Promise<void>
  /**
  @internal
  */
  readonly checkSingleElementCondition: (conditionType: number, options?: unknown) => Promise<void>
  /**
  @internal
  */
  negated: boolean
  readonly not: LocatorExpect
  readonly toBeFocused: () => Promise<void>
  readonly toBeHidden: () => Promise<void>
  readonly toBeVisible: () => Promise<void>
  readonly toContainText: (text: string) => Promise<void>
  readonly toHaveAttribute: (key: string, value: string | null) => Promise<void>
  readonly toHaveClass: (className: string) => Promise<void>
  readonly toHaveCount: (count: number) => Promise<void>
  readonly toHaveCSS: (key: string, value: string) => Promise<void>
  readonly toHaveId: (id: string) => Promise<void>
  readonly toHaveJSProperty: (key: string, value: JsPropertyValue) => Promise<void>
  readonly toHaveText: (text: string) => Promise<void>
  readonly toHaveValue: (value: string) => Promise<void>
  readonly toMatchScreenShot: (uri: string) => Promise<void>
}
