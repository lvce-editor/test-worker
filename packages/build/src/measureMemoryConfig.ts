import { join } from 'node:path'
import { root } from './root.ts'

// Typed registry calls: Linux and Windows PR CI 793,628 -> 796,128 bytes (+0.32%).
export const threshold = 796_500

export const instantiations = 181_000

export const instantiationsPath = join(root, 'packages', 'test-worker')

export const workerPath = join(root, '.tmp/dist/dist/testWorkerMain.js')

export const playwrightPath = new URL('../../../node_modules/playwright/index.mjs', import.meta.url).toString()
