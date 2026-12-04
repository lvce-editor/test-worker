import { RendererWorker } from '@lvce-editor/rpc-registry'

// TODO ask webview worker directly
export const getWebViewInfo = async (webViewId: string): Promise<{ readonly uid: number; readonly origin: string }> => {
  const info = await RendererWorker.invoke('WebView.getWebViewInfo2', webViewId)
  return info
}
