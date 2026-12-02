import { UnsupportedButtonTypeError } from '../UnsupportedButtonTypeError/UnsupportedButtonTypeError.ts'

export const toButtonNumber = (buttonType: string): number => {
  switch (buttonType) {
    case 'left':
      return 0
    case 'middle':
      return 1
    case 'right':
      return 2
    default:
      throw new UnsupportedButtonTypeError(buttonType)
  }
}
