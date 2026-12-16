import * as GetKeyOptions from '../GetKeyOptions/GetKeyOptions.ts'
import * as RendererProcess from '../RendererProcess/RendererProcess.ts'

export interface PressOptions {
  // number of presses, sent one after another; must be a positive integer, defaults to 1
  readonly times?: number
}

const getTimes = (options: PressOptions | undefined): number => {
  const times = options?.times ?? 1
  if (!Number.isSafeInteger(times) || times < 1) {
    throw new RangeError(`times must be a positive integer, received ${times}`)
  }
  return times
}

export const press = async (key: string, options?: PressOptions): Promise<void> => {
  const times = getTimes(options)
  const keyOptions = GetKeyOptions.getKeyOptions(key)
  const pressOptions = {
    bubbles: true,
    cancelable: true,
    ...keyOptions,
  }

  for (let i = 0; i < times; i++) {
    await RendererProcess.invoke('TestFrameWork.performKeyBoardAction', 'press', pressOptions)
  }
}
