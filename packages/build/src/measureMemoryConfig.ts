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
// Dependency update (rpc 6.27, rpc-registry 9.70, app 0.130.0): local Linux main 811,316 -> candidate 812,688 bytes (+1,372, +0.17%).
// Ubuntu PR CI measured the candidate at 812,688 bytes (over the 811,500 limit). Threshold raised to 813,000 (312 bytes headroom).
// Card 6b3187618a8accf28622879a (clickItem test API, +1 thin wrapper): local Linux main 812,628 -> candidate 813,020 bytes (+392, +0.05%).
// Ubuntu PR CI measured the candidate at 813,020 bytes and macOS at 813,092 bytes (over the 813,000 limit). Threshold raised to 813,500 (408 bytes headroom over the highest measured candidate).
// Card 6b30422a29d99432dcc8089b (FileSystem.shouldHaveFiles, +1 thin wrapper): local Linux main 813,020 -> candidate 813,700 bytes (+680, +0.08%).
// PR CI measured the candidate at 813,700 bytes on Ubuntu and Windows and 813,772 bytes on macOS (over the 813,500 limit). Threshold raised to 814,200 (428 bytes headroom over the highest measured candidate).
// Card 6b359950283cc3024ec5e025 (disposable added extensions): local Linux main 813,700 -> candidate 814,332 bytes (+632, +0.08%).
// Threshold raised to 814,700 (296 bytes headroom over the expected macOS value of 814,404).
// Card 6b36147651cbe437af31e141 (Dom page object, +4 thin getters and getElementBounds): local Linux main 814,332 -> candidate 816,296 bytes (+1,964, +0.24%).
// Ubuntu, macOS and Windows PR CI all measured the candidate at 816,296 bytes (over the 814,700 limit). Threshold raised to 816,600 (304 bytes headroom).
export const threshold = 816_600

export const instantiations = 181_000

export const instantiationsPath = join(root, 'packages', 'test-worker')

export const workerPath = join(root, '.tmp/dist/dist/testWorkerMain.js')

export const playwrightPath = new URL('../../../node_modules/playwright/index.mjs', import.meta.url).toString()
