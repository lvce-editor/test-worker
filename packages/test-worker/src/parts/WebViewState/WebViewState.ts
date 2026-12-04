import type { Rpc } from '@lvce-editor/rpc'
const webViews: Record<string, Pick<Rpc, 'invoke'>> = Object.create(null)

export const set = (id: string, webView: Pick<Rpc, 'invoke'>): void => {
  webViews[id] = webView
}

export const get = (id: string): Pick<Rpc, 'invoke'> => {
  return webViews[id]
}
