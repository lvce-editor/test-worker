import { expect, test } from '@jest/globals'
import { RendererWorker } from '@lvce-editor/rpc-registry'
import * as Ports from '../src/parts/TestFrameWorkComponentPorts/TestFrameWorkComponentPorts.ts'

test('addPort opens the editor, enters the value, and submits in order', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Layout.showPanel'() {},
    'Ports.handleAddPortInput'() {},
    'Ports.setPorts'() {},
    'Ports.startAddPort'() {},
    'Ports.submitAddPort'() {},
  })

  await Ports.open()
  await Ports.setPorts([])
  await Ports.addPort('5173')

  expect(mockRpc.invocations).toStrictEqual([
    ['Layout.showPanel', 'Ports'],
    ['Ports.setPorts', []],
    ['Ports.startAddPort'],
    ['Ports.handleAddPortInput', '5173'],
    ['Ports.submitAddPort'],
  ])
})

test('port actions preserve their arguments', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Ports.cancelAddPort'() {},
    'Ports.focusNext'() {},
    'Ports.focusPrevious'() {},
    'Ports.removePort'() {},
    'Ports.setDeltaY'() {},
    'Ports.setPorts'() {},
    'Ports.togglePortActive'() {},
  })
  const ports = [{ active: true, forwardedAddress: 'localhost:5173', origin: 'User', port: 5173, runningProcess: 'vite' }]

  await Ports.setPorts(ports)
  await Ports.cancelAddPort()
  await Ports.focusNext()
  await Ports.focusPrevious()
  await Ports.togglePortActive(5173)
  await Ports.removePort(5173)
  await Ports.setDeltaY(12_000)

  expect(mockRpc.invocations).toStrictEqual([
    ['Ports.setPorts', ports],
    ['Ports.cancelAddPort'],
    ['Ports.focusNext'],
    ['Ports.focusPrevious'],
    ['Ports.togglePortActive', 5173],
    ['Ports.removePort', 5173],
    ['Ports.setDeltaY', 12_000],
  ])
})

test('port cells are indexed within body rows, excluding the header', () => {
  expect(Ports.portCell(2)).toMatchObject({
    _parsed: [
      { selector: '.Ports', type: 1 },
      { selector: '.PortsTableBody .PortsTableRow', type: 1 },
      { index: 2, type: 4 },
      { selector: '.PortsPortColumn', type: 1 },
    ],
  })
  for (const locator of [
    Ports.addressLink(2),
    Ports.processCell(2),
    Ports.originCell(2),
    Ports.statusButton(2),
    Ports.activeIcon(2),
    Ports.inactiveIcon(2),
  ]) {
    expect(locator).toMatchObject({
      _parsed: expect.arrayContaining([
        { selector: '.PortsTableBody .PortsTableRow', type: 1 },
        { index: 2, type: 4 },
      ]),
    })
  }
})

test('view and add editor locators stay scoped to Ports', () => {
  for (const locator of [Ports.headers(), Ports.focusedPort(), Ports.emptyMessage(), Ports.addInput(), Ports.addButton(), Ports.addError()]) {
    expect(locator).toMatchObject({
      _parsed: expect.arrayContaining([{ selector: '.Ports', type: 1 }]),
    })
  }
})

test('add port steps can be invoked individually', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Ports.handleAddPortInput'() {},
    'Ports.startAddPort'() {},
    'Ports.submitAddPort'() {},
  })

  await Ports.startAddPort()
  await Ports.handleAddPortInput('3000')
  await Ports.submitAddPort()

  expect(mockRpc.invocations).toStrictEqual([['Ports.startAddPort'], ['Ports.handleAddPortInput', '3000'], ['Ports.submitAddPort']])
})

test('root, rows and row locators', () => {
  const root = { selector: '.Ports', type: 1 }
  const rows = { selector: '.PortsTableBody .PortsTableRow', type: 1 }
  expect(Ports.root()).toMatchObject({ _parsed: [root] })
  expect(Ports.rows()).toMatchObject({ _parsed: [root, rows] })
  expect(Ports.row(1)).toMatchObject({ _parsed: [root, rows, { index: 1, type: 4 }] })
})
