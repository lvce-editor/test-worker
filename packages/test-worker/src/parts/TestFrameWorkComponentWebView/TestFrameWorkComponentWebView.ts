import type { ILocator } from '../ILocator/ILocator.ts'
import type { ILocatorCreateOptions } from '../ILocatorCreateOptions/ILocatorCreateOptions.ts'

interface WebViewLocator {
  readonly locator: (selector: string, options?: ILocatorCreateOptions) => ILocator
}
import { createLocator } from '../CreateLocator/CreateLocator.ts'
import * as CreatePortRpc from '../CreatePortRpc/CreatePortRpc.ts'
import * as WebViewState from '../WebViewState/WebViewState.ts'

export const fromId = async (webViewId: string): Promise<WebViewLocator> => {
  const rpc = await CreatePortRpc.createPortRpc(webViewId)
  WebViewState.set(webViewId, rpc)
  return {
    locator(selector: string, options?: ILocatorCreateOptions): ILocator {
      const baseLocator = createLocator(selector, options)

      return Object.assign(baseLocator, { webViewId })
    },
  }
}
