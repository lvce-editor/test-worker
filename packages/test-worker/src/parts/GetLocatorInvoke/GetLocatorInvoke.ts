import * as RendererProcess from '../RendererProcess/RendererProcess.ts'
import * as WebViewState from '../WebViewState/WebViewState.ts'

interface Invoke {
  (method: string, ...params: readonly unknown[]): Promise<unknown>
}

export const getLocatorInvoke = (locator: { readonly webViewId?: string }): Invoke => {
  if (locator.webViewId) {
    const module = WebViewState.get(locator.webViewId)
    return module.invoke
  }

  return RendererProcess.invoke
}
