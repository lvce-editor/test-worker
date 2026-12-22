import { expect, test } from '@jest/globals'
import { ExtensionManagementWorker } from '@lvce-editor/rpc-registry'
import * as Git from '../src/parts/TestFrameWorkComponentGit/TestFrameWorkComponentGit.ts'

const gitPush = Git.push

test('init', async () => {
  using mockRpc = ExtensionManagementWorker.registerMockRpc({
    'Extensions.executeCommand'() {
      return undefined
    },
  })

  await Git.init()
  expect(mockRpc.invocations).toStrictEqual([['Extensions.executeCommand', 'git.init', {}]])
})

test('init with options', async () => {
  using mockRpc = ExtensionManagementWorker.registerMockRpc({
    'Extensions.executeCommand'() {
      return undefined
    },
  })

  await Git.init({
    bare: true,
    initialBranch: 'main',
    uri: '/workspace/remote.git',
  })
  expect(mockRpc.invocations).toStrictEqual([
    ['Extensions.executeCommand', 'git.init', { bare: true, initialBranch: 'main', uri: '/workspace/remote.git' }],
  ])
})

test('clone', async () => {
  using mockRpc = ExtensionManagementWorker.registerMockRpc({
    'Extensions.executeCommand'() {
      return undefined
    },
  })

  await Git.clone('https://github.com/lvce-editor/test-worker.git', '/workspace')
  expect(mockRpc.invocations).toStrictEqual([
    ['Extensions.executeCommand', 'git.clone', 'https://github.com/lvce-editor/test-worker.git', '/workspace'],
  ])
})

test('add', async () => {
  using mockRpc = ExtensionManagementWorker.registerMockRpc({
    'Extensions.executeCommand'() {
      return undefined
    },
  })

  await Git.add('.')
  expect(mockRpc.invocations).toStrictEqual([['Extensions.executeCommand', 'git.add', '.']])
})

test('addAll', async () => {
  using mockRpc = ExtensionManagementWorker.registerMockRpc({
    'Extensions.executeCommand'() {
      return undefined
    },
  })

  await Git.addAll()
  expect(mockRpc.invocations).toStrictEqual([['Extensions.executeCommand', 'git.add', '.']])
})

test('stage', async () => {
  using mockRpc = ExtensionManagementWorker.registerMockRpc({
    'Extensions.executeCommand'() {
      return undefined
    },
  })

  await Git.stage('file.txt')
  expect(mockRpc.invocations).toStrictEqual([['Extensions.executeCommand', 'git.stage', 'file.txt']])
})

test('unstage', async () => {
  using mockRpc = ExtensionManagementWorker.registerMockRpc({
    'Extensions.executeCommand'() {
      return undefined
    },
  })

  await Git.unstage('file.txt')
  expect(mockRpc.invocations).toStrictEqual([['Extensions.executeCommand', 'git.unstage', 'file.txt']])
})

test('commit', async () => {
  using mockRpc = ExtensionManagementWorker.registerMockRpc({
    'Extensions.executeCommand'() {
      return undefined
    },
  })

  await Git.commit('feat: initial commit')
  expect(mockRpc.invocations).toStrictEqual([['Extensions.executeCommand', 'git.commit', 'feat: initial commit']])
})

test('commitStaged', async () => {
  using mockRpc = ExtensionManagementWorker.registerMockRpc({
    'Extensions.executeCommand'() {
      return undefined
    },
  })

  await Git.commitStaged('feat: staged only commit')
  expect(mockRpc.invocations).toStrictEqual([['Extensions.executeCommand', 'git.commitStaged', 'feat: staged only commit']])
})

test('push', async () => {
  using mockRpc = ExtensionManagementWorker.registerMockRpc({
    'Extensions.executeCommand'() {
      return undefined
    },
  })

  await gitPush('origin', 'main')
  expect(mockRpc.invocations).toStrictEqual([['Extensions.executeCommand', 'git.push', { setUpstream: ['origin', 'main'] }]])
})

test('push with options', async () => {
  using mockRpc = ExtensionManagementWorker.registerMockRpc({
    'Extensions.executeCommand'() {
      return undefined
    },
  })

  await gitPush({ setUpstream: ['origin', 'main'] })
  expect(mockRpc.invocations).toStrictEqual([['Extensions.executeCommand', 'git.push', { setUpstream: ['origin', 'main'] }]])
})

test('pull', async () => {
  using mockRpc = ExtensionManagementWorker.registerMockRpc({
    'Extensions.executeCommand'() {
      return undefined
    },
  })

  await Git.pull('origin', 'main')
  expect(mockRpc.invocations).toStrictEqual([['Extensions.executeCommand', 'git.pull', 'origin', 'main']])
})

test('fetch', async () => {
  using mockRpc = ExtensionManagementWorker.registerMockRpc({
    'Extensions.executeCommand'() {
      return undefined
    },
  })

  await Git.fetch('origin')
  expect(mockRpc.invocations).toStrictEqual([['Extensions.executeCommand', 'git.fetch', 'origin']])
})

test('fetchAll', async () => {
  using mockRpc = ExtensionManagementWorker.registerMockRpc({
    'Extensions.executeCommand'() {
      return undefined
    },
  })

  await Git.fetchAll()
  expect(mockRpc.invocations).toStrictEqual([['Extensions.executeCommand', 'git.fetchAll']])
})

test('fetchPrune', async () => {
  using mockRpc = ExtensionManagementWorker.registerMockRpc({
    'Extensions.executeCommand'() {
      return undefined
    },
  })

  await Git.fetchPrune()
  expect(mockRpc.invocations).toStrictEqual([['Extensions.executeCommand', 'git.fetchPrune']])
})

test('stash', async () => {
  using mockRpc = ExtensionManagementWorker.registerMockRpc({
    'Extensions.executeCommand'() {
      return undefined
    },
  })

  await Git.stash()
  expect(mockRpc.invocations).toStrictEqual([['Extensions.executeCommand', 'git.stash']])
})

test('stash with message', async () => {
  using mockRpc = ExtensionManagementWorker.registerMockRpc({
    'Extensions.executeCommand'() {
      return undefined
    },
  })

  await Git.stash('wip: save local changes')
  expect(mockRpc.invocations).toStrictEqual([['Extensions.executeCommand', 'git.stash', 'wip: save local changes']])
})

test('unstash', async () => {
  using mockRpc = ExtensionManagementWorker.registerMockRpc({
    'Extensions.executeCommand'() {
      return undefined
    },
  })

  await Git.unstash()
  expect(mockRpc.invocations).toStrictEqual([['Extensions.executeCommand', 'git.unstash']])
})

test('applyStash', async () => {
  using mockRpc = ExtensionManagementWorker.registerMockRpc({
    'Extensions.executeCommand'() {
      return undefined
    },
  })

  await Git.applyStash()
  expect(mockRpc.invocations).toStrictEqual([['Extensions.executeCommand', 'git.applyStash']])
})

test('checkout', async () => {
  using mockRpc = ExtensionManagementWorker.registerMockRpc({
    'Extensions.executeCommand'() {
      return undefined
    },
  })

  await Git.checkout('feature/test')
  expect(mockRpc.invocations).toStrictEqual([['Extensions.executeCommand', 'git.checkout', 'feature/test']])
})

test('branch', async () => {
  using mockRpc = ExtensionManagementWorker.registerMockRpc({
    'Extensions.executeCommand'() {
      return undefined
    },
  })

  await Git.branch('feature/test')
  expect(mockRpc.invocations).toStrictEqual([['Extensions.executeCommand', 'git.branch', 'feature/test']])
})

test('deleteBranch', async () => {
  using mockRpc = ExtensionManagementWorker.registerMockRpc({
    'Extensions.executeCommand'() {
      return undefined
    },
  })

  await Git.deleteBranch('feature/test')
  expect(mockRpc.invocations).toStrictEqual([['Extensions.executeCommand', 'git.deleteBranch', 'feature/test']])
})

test('renameBranch', async () => {
  using mockRpc = ExtensionManagementWorker.registerMockRpc({
    'Extensions.executeCommand'() {
      return undefined
    },
  })

  await Git.renameBranch('feature/renamed')
  expect(mockRpc.invocations).toStrictEqual([['Extensions.executeCommand', 'git.renameBranch', 'feature/renamed']])
})

test('cherryPick', async () => {
  using mockRpc = ExtensionManagementWorker.registerMockRpc({
    'Extensions.executeCommand'() {
      return undefined
    },
  })

  await Git.cherryPick('abc123')
  expect(mockRpc.invocations).toStrictEqual([['Extensions.executeCommand', 'git.cherryPick', 'abc123']])
})

test('merge', async () => {
  using mockRpc = ExtensionManagementWorker.registerMockRpc({
    'Extensions.executeCommand'() {
      return undefined
    },
  })

  await Git.merge('origin/main')
  expect(mockRpc.invocations).toStrictEqual([['Extensions.executeCommand', 'git.merge', 'origin/main']])
})

test('rebase', async () => {
  using mockRpc = ExtensionManagementWorker.registerMockRpc({
    'Extensions.executeCommand'() {
      return undefined
    },
  })

  await Git.rebase('origin/main')
  expect(mockRpc.invocations).toStrictEqual([['Extensions.executeCommand', 'git.rebase', 'origin/main']])
})

test('createTag', async () => {
  using mockRpc = ExtensionManagementWorker.registerMockRpc({
    'Extensions.executeCommand'() {
      return undefined
    },
  })

  await Git.createTag('v1.0.0')
  expect(mockRpc.invocations).toStrictEqual([['Extensions.executeCommand', 'git.createTag', 'v1.0.0']])
})

test('deleteTag', async () => {
  using mockRpc = ExtensionManagementWorker.registerMockRpc({
    'Extensions.executeCommand'() {
      return undefined
    },
  })

  await Git.deleteTag('v1.0.0')
  expect(mockRpc.invocations).toStrictEqual([['Extensions.executeCommand', 'git.deleteTag', 'v1.0.0']])
})

test('undoLastCommit', async () => {
  using mockRpc = ExtensionManagementWorker.registerMockRpc({
    'Extensions.executeCommand'() {
      return undefined
    },
  })

  await Git.undoLastCommit()
  expect(mockRpc.invocations).toStrictEqual([['Extensions.executeCommand', 'git.undoLastCommit']])
})

test('cleanAll', async () => {
  using mockRpc = ExtensionManagementWorker.registerMockRpc({
    'Extensions.executeCommand'() {
      return undefined
    },
  })

  await Git.cleanAll()
  expect(mockRpc.invocations).toStrictEqual([['Extensions.executeCommand', 'git.cleanAll']])
})

test('createWorktree', async () => {
  using mockRpc = ExtensionManagementWorker.registerMockRpc({
    'Extensions.executeCommand'() {
      return undefined
    },
  })

  await Git.createWorktree('/workspace-feature', 'feature/test')
  expect(mockRpc.invocations).toStrictEqual([['Extensions.executeCommand', 'git.createWorktree', '/workspace-feature', 'feature/test']])
})

test('deleteWorktree', async () => {
  using mockRpc = ExtensionManagementWorker.registerMockRpc({
    'Extensions.executeCommand'() {
      return undefined
    },
  })

  await Git.deleteWorktree('/workspace-feature')
  expect(mockRpc.invocations).toStrictEqual([['Extensions.executeCommand', 'git.deleteWorktree', '/workspace-feature']])
})

test('status', async () => {
  const gitStatus = { branch: 'main', staged: ['a.ts'], unstaged: ['b.ts'] }
  using mockRpc = ExtensionManagementWorker.registerMockRpc({
    'Extensions.executeCommand'() {
      return gitStatus
    },
  })

  const result = await Git.status()
  expect(result).toBe(gitStatus)
  expect(mockRpc.invocations).toStrictEqual([['Extensions.executeCommand', 'git.status']])
})

test('addRemote', async () => {
  using mockRpc = ExtensionManagementWorker.registerMockRpc({
    'Extensions.executeCommand'() {
      return undefined
    },
  })

  await Git.addRemote('origin', 'https://github.com/lvce-editor/test-worker.git')
  expect(mockRpc.invocations).toStrictEqual([
    ['Extensions.executeCommand', 'git.addRemote', 'origin', 'https://github.com/lvce-editor/test-worker.git'],
  ])
})

test('setOrigin', async () => {
  using mockRpc = ExtensionManagementWorker.registerMockRpc({
    'Extensions.executeCommand'() {
      return undefined
    },
  })

  await Git.setOrigin('https://github.com/lvce-editor/test-worker.git')
  expect(mockRpc.invocations).toStrictEqual([
    ['Extensions.executeCommand', 'git.addRemote', 'origin', 'https://github.com/lvce-editor/test-worker.git'],
  ])
})

test('setUpstream', async () => {
  using mockRpc = ExtensionManagementWorker.registerMockRpc({
    'Extensions.executeCommand'() {
      return undefined
    },
  })

  await Git.setUpstream('https://github.com/lvce-editor/lvce-editor.git')
  expect(mockRpc.invocations).toStrictEqual([
    ['Extensions.executeCommand', 'git.addRemote', 'upstream', 'https://github.com/lvce-editor/lvce-editor.git'],
  ])
})
test('removeRemote', async () => {
  using mockRpc = ExtensionManagementWorker.registerMockRpc({
    'Extensions.executeCommand'() {
      return undefined
    },
  })

  await Git.removeRemote('origin')
  expect(mockRpc.invocations).toStrictEqual([['Extensions.executeCommand', 'git.removeRemote', 'origin']])
})
test('removeOrigin', async () => {
  using mockRpc = ExtensionManagementWorker.registerMockRpc({
    'Extensions.executeCommand'() {
      return undefined
    },
  })

  await Git.removeOrigin()
  expect(mockRpc.invocations).toStrictEqual([['Extensions.executeCommand', 'git.removeRemote', 'origin']])
})

test('removeUpstream', async () => {
  using mockRpc = ExtensionManagementWorker.registerMockRpc({
    'Extensions.executeCommand'() {
      return undefined
    },
  })

  await Git.removeUpstream()
  expect(mockRpc.invocations).toStrictEqual([['Extensions.executeCommand', 'git.removeRemote', 'upstream']])
})
test('setConfig', async () => {
  using mockRpc = ExtensionManagementWorker.registerMockRpc({
    'Extensions.executeCommand'() {
      return undefined
    },
  })

  await Git.setConfig('user.name', 'Lvce Editor')
  expect(mockRpc.invocations).toStrictEqual([['Extensions.executeCommand', 'git.setConfig', 'user.name', 'Lvce Editor']])
})

test('config', async () => {
  using mockRpc = ExtensionManagementWorker.registerMockRpc({
    'Extensions.executeCommand'() {
      return undefined
    },
  })

  await Git.config({
    'user.email': 'user@example.com',
    'user.name': 'Lvce Editor',
  })
  expect(mockRpc.invocations).toStrictEqual([
    ['Extensions.executeCommand', 'git.setConfig', 'user.email', 'user@example.com'],
    ['Extensions.executeCommand', 'git.setConfig', 'user.name', 'Lvce Editor'],
  ])
})

test('shouldHaveCommit throws when commits is not an array', async () => {
  using mockRpc = ExtensionManagementWorker.registerMockRpc({
    'Extensions.executeCommand'() {
      return undefined
    },
  })

  await expect(Git.shouldHaveCommit('feat: initial commit')).rejects.toThrow(new TypeError('Expected commits to be an array, but got undefined'))
  expect(mockRpc.invocations).toStrictEqual([['Extensions.executeCommand', 'git.getCommits']])
})

test('shouldHaveCommit throws when commit count does not match', async () => {
  using mockRpc = ExtensionManagementWorker.registerMockRpc({
    'Extensions.executeCommand'() {
      return []
    },
  })

  await expect(Git.shouldHaveCommit('feat: initial commit')).rejects.toThrow(new Error('Expected 1 commit, but got 0'))
  expect(mockRpc.invocations).toStrictEqual([['Extensions.executeCommand', 'git.getCommits']])
})

test('shouldHaveCommit throws when commit hash is missing', async () => {
  using mockRpc = ExtensionManagementWorker.registerMockRpc({
    'Extensions.executeCommand'() {
      return [
        {
          hash: '',
          message: 'feat: initial commit',
        },
      ]
    },
  })

  await expect(Git.shouldHaveCommit('feat: initial commit')).rejects.toThrow(new Error('Expected commit hash to be defined'))
  expect(mockRpc.invocations).toStrictEqual([['Extensions.executeCommand', 'git.getCommits']])
})

test('shouldHaveCommit throws when commit message does not match', async () => {
  using mockRpc = ExtensionManagementWorker.registerMockRpc({
    'Extensions.executeCommand'() {
      return [
        {
          hash: 'abc123',
          message: 'feat: unexpected commit',
        },
      ]
    },
  })

  await expect(Git.shouldHaveCommit('feat: initial commit')).rejects.toThrow(
    new Error('Expected commit message to be "feat: initial commit", but got "feat: unexpected commit"'),
  )
  expect(mockRpc.invocations).toStrictEqual([['Extensions.executeCommand', 'git.getCommits']])
})

test('shouldHaveCommit succeeds when commit matches', async () => {
  using mockRpc = ExtensionManagementWorker.registerMockRpc({
    'Extensions.executeCommand'() {
      return [
        {
          hash: 'abc123',
          message: 'feat: initial commit',
        },
      ]
    },
  })

  await expect(Git.shouldHaveCommit('feat: initial commit')).resolves.toBeUndefined()
  expect(mockRpc.invocations).toStrictEqual([['Extensions.executeCommand', 'git.getCommits']])
})

test('shouldHaveInvocations succeeds when invocations match', async () => {
  const invocations = [{ command: ['git', 'status'], cwd: 'file:///workspace' }]
  using mockRpc = ExtensionManagementWorker.registerMockRpc({
    'Extensions.executeCommand'() {
      return invocations
    },
  })

  await expect(Git.shouldHaveInvocations(invocations)).resolves.toBeUndefined()
  expect(mockRpc.invocations).toStrictEqual([['Extensions.executeCommand', 'git.getInvocations']])
})

test('shouldHaveInvocations rejects when invocations do not match', async () => {
  using mockRpc = ExtensionManagementWorker.registerMockRpc({
    'Extensions.executeCommand'() {
      return []
    },
  })

  await expect(Git.shouldHaveInvocations([{ command: ['git', 'status'], cwd: 'file:///workspace' }])).rejects.toThrow(
    new Error('expected git invocation {"command":["git","status"],"cwd":"file:///workspace"} in []'),
  )
  expect(mockRpc.invocations).toStrictEqual([['Extensions.executeCommand', 'git.getInvocations']])
})

test('push without arguments uses default options', async () => {
  using mockRpc = ExtensionManagementWorker.registerMockRpc({
    'Extensions.executeCommand'() {},
  })
  await gitPush()
  expect(mockRpc.invocations).toStrictEqual([['Extensions.executeCommand', 'git.push', {}]])
})

test('push with only a remote uses an empty upstream branch', async () => {
  using mockRpc = ExtensionManagementWorker.registerMockRpc({
    'Extensions.executeCommand'() {},
  })
  await gitPush('origin')
  expect(mockRpc.invocations).toStrictEqual([['Extensions.executeCommand', 'git.push', { setUpstream: ['origin', ''] }]])
})
