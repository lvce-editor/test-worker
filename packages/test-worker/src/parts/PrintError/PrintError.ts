export const printError = (error: unknown): void => {
  if (error && error.constructor.name === 'AssertionError') {
    console.error((error as Error).message)
  } else {
    console.error(error)
  }
}
