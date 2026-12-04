export const stringifyError = (error: unknown): string => {
  if (!error) {
    return String(error)
  }
  const { constructor, message } = error as { readonly constructor: { readonly name: string }; readonly message?: unknown }
  if (message && constructor.name && constructor.name !== 'Error' && constructor.name !== 'VError') {
    // eslint-disable-next-line @typescript-eslint/no-base-to-string -- Preserve custom stringification for nonstandard error classes.
    return String(error)
  }
  return String(message)
}
