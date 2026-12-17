import { RendererWorker } from '@lvce-editor/rpc-registry'
import type { Api } from '../Api/Api.ts'
import * as AutoFixState from '../AutoFixState/AutoFixState.ts'
import { createApi } from '../CreateApi/CreateApi.ts'
import * as DirectViewWorker from '../DirectViewWorker/DirectViewWorker.ts'
import * as ExecuteTest2 from '../ExecuteTest2/ExecuteTest2.ts'
import * as ExecuteTest from '../ExecuteTest/ExecuteTest.ts'
import { formatDuration } from '../FormatDuration/FormatDuration.ts'
import { hotReloadEnabled } from '../HotReloadEnabled/HotReloadEnabled.ts'
import * as ImportTest from '../ImportTest/ImportTest.ts'
import { printTestError } from '../PrintTestError/PrintTestError.ts'
import * as RendererProcess from '../RendererProcess/RendererProcess.ts'
import { roundTestResults } from '../RoundTestResults/RoundTestResults.ts'
import * as ShouldSkipTest from '../ShouldSkipTest/ShouldSkipTest.ts'
import * as TestFrameWork from '../TestFrameWork/TestFrameWork.ts'
import * as TestFrameWorkComponentFileSystem from '../TestFrameWorkComponentFileSystem/TestFrameWorkComponentFileSystem.ts'
import * as TestFrameWorkComponentUrl from '../TestFrameWorkComponentUrl/TestFrameWorkComponentUrl.ts'
import * as TestInfoCache from '../TestInfoCache/TestInfoCache.ts'
import * as TestState from '../TestState/TestState.ts'
import * as TestType from '../TestType/TestType.ts'
import * as Timestamp from '../Timestamp/Timestamp.ts'
import { watchForHotReload } from '../WatchForHotReload/WatchForHotReload.ts'

export interface ExecuteAllTest {
  readonly name: string
  readonly url: string
}

interface ExecuteAllTestResult {
  readonly end: number
  readonly error: string
  readonly name: string
  readonly start: number
  readonly status: string
}

type ImportedExecuteAllTest =
  | {
      readonly item: ExecuteAllTest
      readonly module: Awaited<ReturnType<typeof ImportTest.importTest>>
      readonly type: 'success'
    }
  | {
      readonly error: unknown
      readonly item: ExecuteAllTest
      readonly type: 'error'
    }

const toErrorMessage = (error: unknown): string => {
  if (error instanceof Error) {
    return error.message
  }
  return String(error)
}

const getSkippedResult = (name: string): ExecuteAllTestResult => {
  const now = Timestamp.now()
  return {
    end: now,
    error: '',
    name,
    start: now,
    status: 'skip',
  }
}

const getMissingTestResult = (name: string): ExecuteAllTestResult => {
  const now = Timestamp.now()
  return {
    end: now,
    error: 'test function not found',
    name,
    start: now,
    status: TestType.Fail,
  }
}

const getImportErrorResult = (name: string, error: unknown): ExecuteAllTestResult => {
  const now = Timestamp.now()
  return {
    end: now,
    error: toErrorMessage(error),
    name,
    start: now,
    status: TestType.Fail,
  }
}

const getExecutedResult = async (name: string, test: (globals: Api) => unknown, globals: Api): Promise<ExecuteAllTestResult> => {
  const result = await ExecuteTest2.executeTest2(name, test, globals, Timestamp.now)
  return {
    end: result.end,
    error: result.error ? toErrorMessage(result.error) : '',
    name,
    start: result.start,
    status: result.type,
  }
}

const importExecuteAllTest = async (item: ExecuteAllTest): Promise<ImportedExecuteAllTest> => {
  try {
    const module = await ImportTest.importTest(item.url)
    return {
      item,
      module,
      type: 'success',
    }
  } catch (error) {
    return {
      error,
      item,
      type: 'error',
    }
  }
}

const executeAllTest = async (importedTest: ImportedExecuteAllTest, globals: Api): Promise<ExecuteAllTestResult> => {
  const { item } = importedTest
  if (importedTest.type === 'error') {
    return getImportErrorResult(item.name, importedTest.error)
  }
  try {
    const { module } = importedTest
    const { mockRpc, skip, test } = module
    if (mockRpc) {
      TestState.setMockRpc(mockRpc)
    }
    if (ShouldSkipTest.shouldSkipTest(skip)) {
      return getSkippedResult(item.name)
    }
    if (!test) {
      return getMissingTestResult(item.name)
    }
    await TestFrameWorkComponentFileSystem.remove('memfs:///workspace')
    await TestFrameWorkComponentFileSystem.mkdir('memfs:///workspace')
    await RendererWorker.invoke('Main.closeAllEditors')
    await RendererWorker.invoke('Layout.resetViewLocations')
    await DirectViewWorker.invoke('ActivityBar', 'ActivityBar.resize', {
      height: 336,
      width: 48,
      x: 0,
      y: 0,
    })
    return await getExecutedResult(item.name, test, globals)
  } catch (error) {
    return getImportErrorResult(item.name, error)
  }
}

const getCountText = (count: number): string => {
  if (count === 1) {
    return '1 test'
  }
  return `${count} tests`
}

const getSummaryParts = (results: readonly ExecuteAllTestResult[]): readonly string[] => {
  const passed = results.filter((result) => result.status === TestType.Pass).length
  const failed = results.filter((result) => result.status === TestType.Fail).length
  const skipped = results.filter((result) => result.status === 'skip').length
  const parts = []
  if (passed > 0) {
    parts.push(`${getCountText(passed)} passed`)
  }
  if (failed > 0) {
    parts.push(`${getCountText(failed)} failed`)
  }
  if (skipped > 0) {
    parts.push(`${getCountText(skipped)} skipped`)
  }
  if (parts.length === 0) {
    return ['0 tests passed']
  }
  return parts
}

const showAllTestsOverlay = async (results: readonly ExecuteAllTestResult[], duration: number): Promise<void> => {
  const hasFailures = results.some((result) => result.status === TestType.Fail)
  const hasPassed = results.some((result) => result.status === TestType.Pass)
  let type = 'skip'
  let background = 'yellow'
  if (hasPassed) {
    type = TestType.Pass
    background = 'green'
  }
  if (hasFailures) {
    type = TestType.Fail
    background = 'red'
  }
  const text = `${getSummaryParts(results).join(', ')} in ${formatDuration(duration)}`
  await RendererProcess.invoke('TestFrameWork.showOverlay', type, background, text)
}

// TODO move this into three steps:
// 1. import test module
// 2. execute test
// 3. print out results
export const execute = async (href: string, platform: number, assetDir: string): Promise<void> => {
  TestInfoCache.push({
    assetDir,
    inProgress: true,
    platform,
    url: href,
  })
  const globals = createApi(platform, assetDir)
  // TODO
  // 0. wait for page to be ready
  // 1. get script to import from renderer process (URL or from HTML)
  const scriptUrl = href
  TestFrameWorkComponentUrl.setUrl(scriptUrl) // TODO avoid side effect
  try {
    // 2. import that script
    const { mockRpc, name, skip, test } = await ImportTest.importTest(scriptUrl)
    if (mockRpc) {
      TestState.setMockRpc(mockRpc)
    }
    if (test) {
      if (ShouldSkipTest.shouldSkipTest(skip)) {
        await TestFrameWork.skipTest(name)
      } else {
        await ExecuteTest.executeTest(name, test, globals)
      }
    }
    // TODO maybe setup file watcher earlier, to not miss events?
  } catch (error) {
    AutoFixState.clear()
    await printTestError(error)
    await RendererProcess.invoke('TestFrameWork.showOverlay', TestType.Fail, 'red', `test failed: ${error}`)
    return
  } finally {
    TestInfoCache.push({
      assetDir,
      inProgress: false,
      platform,
      url: href,
    })
  }

  // TODO if file watcher was previously added, don't need to add one
  try {
    if (await hotReloadEnabled()) {
      await watchForHotReload(platform, href)
    }
  } catch {
    // ignore
  }
}

export const executeAll = async (tests: readonly ExecuteAllTest[], href: string, platform: number, assetDir: string): Promise<void> => {
  TestInfoCache.push({
    assetDir,
    inProgress: true,
    platform,
    url: href,
  })
  const globals = createApi(platform, assetDir)
  const results: ExecuteAllTestResult[] = []
  const start = Timestamp.now()
  const importedTests = await Promise.all(tests.map(importExecuteAllTest))
  for (const importedTest of importedTests) {
    const result = await executeAllTest(importedTest, globals)
    results.push(result)
  }
  const end = Timestamp.now()
  await showAllTestsOverlay(results, end - start)
  await RendererProcess.invoke('TestFrameWork.showTestResults', JSON.stringify(roundTestResults(results)))
  TestInfoCache.push({
    assetDir,
    inProgress: false,
    platform,
    url: href,
  })
}
