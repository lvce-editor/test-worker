export class UnsupportedButtonTypeError extends Error {
  constructor(buttonType: string) {
    super(`unsupported button type: ${buttonType}`)
    this.name = 'UnsupportedButtonTypeError'
  }
}
