import * as Assert from '../Assert/Assert.ts'
import { getLocatorInvoke } from '../GetLocatorInvoke/GetLocatorInvoke.ts'

export const locatorInvoke = async <Result = unknown>(locator: unknown, method: unknown, ...params: readonly unknown[]): Promise<Result> => {
  Assert.object(locator)
  Assert.string(method)
  const invoke = getLocatorInvoke(locator as { readonly webViewId?: string })
  return invoke(method as string, ...params) as Promise<Result>
}
