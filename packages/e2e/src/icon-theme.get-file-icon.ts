import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'icon-theme.get-file-icon'

export const test: Test = async ({ IconTheme }) => {
  const typeScriptIcon = await IconTheme.getFileIcon({ name: 'main.ts' })
  const markdownIcon = await IconTheme.getFileIcon({ name: 'README.md' })

  if (typeScriptIcon === '' || markdownIcon === '') {
    throw new Error('expected file icons to be non-empty')
  }
  if (typeScriptIcon === markdownIcon) {
    throw new Error(`expected different icons for main.ts and README.md but both were ${typeScriptIcon}`)
  }
}
