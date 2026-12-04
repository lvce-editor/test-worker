export const callFunction = async <T>(fn: (args: T) => unknown, args: T): Promise<unknown> => {
  try {
    await fn(args)
    return undefined
  } catch (error) {
    return error
  }
}
