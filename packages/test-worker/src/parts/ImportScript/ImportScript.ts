export const importScript = async <T = unknown>(url: string): Promise<T> => {
  try {
    return await import(url)
  } catch (error) {
    throw error
    // TODO
    // const actualErrorMessage = await TryToGetactualImportErrorMessage.tryToGetActualImportErrorMessage(URL, error)
    // throw new Error(actualErrorMessage)
  }
}
