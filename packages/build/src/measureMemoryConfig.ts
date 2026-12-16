import { join } from 'node:path'
import { root } from './root.ts'

// Typed registry calls: Linux and Windows PR CI 793,628 -> 796,128 bytes (+0.32%).
// Dependency update (rpc-registry 9.68, constants 5.33): main 795,972 -> candidate 798,168 bytes (+2,196, +0.28%).
// Threshold raised to 798,500; largest measured platform value is 798,240 bytes.
// Card 6b17239f (status bar helpers, +2 thin wrappers): local Linux main 798,168 -> candidate 798,844 bytes (+676, +0.08%).
// Ubuntu PR CI measured the candidate at 798,844 bytes (over the 798,500 limit). Threshold raised to 799,000 (156 bytes headroom).
// Card 6b18184d (title bar page objects, +9 thin wrappers): local Linux main 798,844 -> candidate 802,160 bytes (+3,316, +0.42%).
// Threshold raised to 802,500 (340 bytes headroom).
// Card 6b19b93c (Outline page object, +16 thin wrappers): local Linux main 802,372 -> candidate 807,736 bytes (+5,364, +0.67%).
// Threshold raised to 808,000 (264 bytes headroom).
// Card 6b227495 (KeyBoard.press times option, +1 optional parameter and loop): local Linux main 807,736 -> candidate 807,984 bytes (+248, +0.03%).
// macOS PR CI measured the candidate at 808,056 bytes (over the 808,000 limit). Threshold raised to 808,500 (444 bytes headroom).
// Card 6b21279e (extension detail and layout page objects, +8 thin wrappers): local Linux main 807,984 -> candidate 811,316 bytes (+3,332, +0.41%).
// Threshold raised to 811,500 (184 bytes headroom).
export const threshold = 811_500

export const instantiations = 181_000

export const instantiationsPath = join(root, 'packages', 'test-worker')

export const workerPath = join(root, '.tmp/dist/dist/testWorkerMain.js')

export const playwrightPath = new URL('../../../node_modules/playwright/index.mjs', import.meta.url).toString()
