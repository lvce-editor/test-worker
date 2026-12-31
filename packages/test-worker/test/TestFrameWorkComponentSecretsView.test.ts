import { expect, test } from '@jest/globals'
import { RendererWorker } from '@lvce-editor/rpc-registry'
import type { ILocatorInternal } from '../src/parts/ILocatorInternal/ILocatorInternal.ts'
import * as SecretsView from '../src/parts/TestFrameWorkComponentSecretsView/TestFrameWorkComponentSecretsView.ts'

const getSelector = (locator: unknown): string => (locator as ILocatorInternal)._selector

test('show and setData', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Main.openUri'() {},
    'SecretsView.setData'() {},
  })
  const data = [{ extensionId: 'sample.extension', key: 'token', value: 'secret' }]
  await SecretsView.show()
  await SecretsView.setData(data)
  expect(mockRpc.invocations).toStrictEqual([
    ['Main.openUri', 'secrets://'],
    ['SecretsView.setData', data],
  ])
})

test('locators', () => {
  expect(getSelector(SecretsView.root())).toBe('.SecretsView')
  expect(getSelector(SecretsView.rows())).toBe('.SecretsViewRow')
  expect(getSelector(SecretsView.extensionId(2))).toBe('.SecretsViewRow .SecretsViewExtensionId')
  expect(getSelector(SecretsView.key(2))).toBe('.SecretsViewRow .SecretsViewKey')
  expect(getSelector(SecretsView.value(2))).toBe('.SecretsViewRow .SecretsViewValue')
})

test('actions click the view and selected row buttons', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'TestFrameWork.performAction'() {},
  })

  await SecretsView.edit(1)
  await SecretsView.save(2)
  await SecretsView.cancel(3)
  await SecretsView.toggleReveal(1)
  await SecretsView.copy(2)
  await SecretsView.deleteSecret(3)

  expect(mockRpc.invocations).toHaveLength(6)
  expect(mockRpc.invocations.map((invocation) => invocation[0])).toStrictEqual([
    'TestFrameWork.performAction',
    'TestFrameWork.performAction',
    'TestFrameWork.performAction',
    'TestFrameWork.performAction',
    'TestFrameWork.performAction',
    'TestFrameWork.performAction',
  ])
})

test('row selects the row at the given index', () => {
  expect(SecretsView.row(2)).toMatchObject({
    _parsed: [
      { selector: '.SecretsViewRow', type: 1 },
      { index: 2, type: 4 },
    ],
  })
})
