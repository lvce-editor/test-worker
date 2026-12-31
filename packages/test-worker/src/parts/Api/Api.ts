import type { test } from '../TestFrameWork/TestFrameWork.ts'
import type { expect, getTmpDir, Locator } from '../TestFrameWork/TestFrameWork.ts'
import type { ColorPicker, DiffView } from '../TestFrameWorkComponent/TestFrameWorkComponent.ts'
import type * as About from '../TestFrameWorkComponentAbout/TestFrameWorkComponentAbout.ts'
import type * as ActivityBar from '../TestFrameWorkComponentActivityBar/TestFrameworkComponentActivityBar.ts'
import type * as Audio from '../TestFrameWorkComponentAudio/TestFrameWorkComponentAudio.ts'
import type * as CacheWorker from '../TestFrameWorkComponentCacheWorker/TestFrameWorkComponentCacheWorker.ts'
import type * as Chat from '../TestFrameWorkComponentChat/TestFrameWorkComponentChat.ts'
import type * as ChatDebug from '../TestFrameWorkComponentChatDebug/TestFrameWorkComponentChatDebug.ts'
import type * as ChatView2 from '../TestFrameWorkComponentChatView2/TestFrameWorkComponentChatView2.ts'
import type * as ClipBoard from '../TestFrameWorkComponentClipBoard/TestFrameworkComponentClipBoard.ts'
import type * as ColorTheme from '../TestFrameWorkComponentColorTheme/TestFrameWorkComponentColorTheme.ts'
import type * as Command from '../TestFrameWorkComponentCommand/TestFrameWorkComponentCommand.ts'
import type * as ComponentState from '../TestFrameWorkComponentComponentState/TestFrameWorkComponentComponentState.ts'
import type * as ContextMenu from '../TestFrameWorkComponentContextMenu/TestFrameWorkComponentContextMenu.ts'
import type * as Devcontainer from '../TestFrameWorkComponentDevcontainer/TestFrameWorkComponentDevcontainer.ts'
import type * as Developer from '../TestFrameWorkComponentDeveloper/TestFrameWorkComponentDeveloper.ts'
import type * as Dialog from '../TestFrameWorkComponentDialog/TestFrameWorkComponentDialog.ts'
import type * as Dom from '../TestFrameWorkComponentDom/TestFrameWorkComponentDom.ts'
import type * as DragAndDrop from '../TestFrameWorkComponentDragAndDrop/TestFrameWorkComponentDragAndDrop.ts'
import type * as Editor from '../TestFrameWorkComponentEditor/TestFrameWorkComponentEditor.ts'
import type * as EditorCompletion from '../TestFrameWorkComponentEditorCompletion/TestFrameWorkComponentEditorCompletion.ts'
import type * as EditorHover from '../TestFrameWorkComponentEditorHover/TestFrameWorkComponentEditorHover.ts'
import type * as EditorRename from '../TestFrameWorkComponentEditorRename/TestFrameWorkComponentEditorRename.ts'
import type * as EditorSourceAction from '../TestFrameWorkComponentEditorSourceAction/TestFrameWorkComponentEditorSourceAction.ts'
import type * as Explorer from '../TestFrameWorkComponentExplorer/TestFrameWorkComponentExplorer.ts'
import type * as Extension from '../TestFrameWorkComponentExtension/TestFrameWorkComponentExtension.ts'
import type * as ExtensionDetail from '../TestFrameWorkComponentExtensionDetail/TestFrameWorkComponentExtensionDetail.ts'
import type * as ExtensionSearch from '../TestFrameWorkComponentExtensionSearch/TestFrameWorkComponentExtensionSearch.ts'
import type * as FileSystem from '../TestFrameWorkComponentFileSystem/TestFrameWorkComponentFileSystem.ts'
import type * as FindWidget from '../TestFrameWorkComponentFindWidget/TestFrameWorkComponentFindWidget.ts'
import type * as Git from '../TestFrameWorkComponentGit/TestFrameWorkComponentGit.ts'
import type * as IconTheme from '../TestFrameWorkComponentIconTheme/TestFrameWorkComponentIconTheme.ts'
import type * as IframeInspector from '../TestFrameWorkComponentIframeInspector/TestFrameWorkComponentIframeInspector.ts'
import type * as KeyBindingsEditor from '../TestFrameWorkComponentKeyBindingsEditor/TestFrameWorkComponentKeyBindingsEditor.ts'
import type * as KeyBoard from '../TestFrameWorkComponentKeyBoard/TestFrameWorkComponentKeyBoard.ts'
import type * as LanguageModels from '../TestFrameWorkComponentLanguageModels/TestFrameWorkComponentLanguageModels.ts'
import type * as Layout from '../TestFrameWorkComponentLayout/TestFrameWorkComponentLayout.ts'
import type * as Main from '../TestFrameWorkComponentMain/TestFrameWorkComponentMain.ts'
import type * as MarkdownPreview from '../TestFrameWorkComponentMarkdownPreview/TestFrameWorkComponentMarkdownPreview.ts'
import type * as Open from '../TestFrameWorkComponentOpen/TestFrameworkComponentOpen.ts'
import type * as OriginPrivateFileSystem from '../TestFrameWorkComponentOriginPrivateFileSystem/TestFrameWorkComponentOriginPrivateFileSystem.ts'
import type * as Outline from '../TestFrameWorkComponentOutline/TestFrameWorkComponentOutline.ts'
import type * as Output from '../TestFrameWorkComponentOutput/TestFrameWorkComponentOutput.ts'
import type * as Panel from '../TestFrameWorkComponentPanel/TestFrameWorkComponentPanel.ts'
import type * as Platform from '../TestFrameWorkComponentPlatform/TestFrameWorkComponentPlatform.ts'
import type * as Ports from '../TestFrameWorkComponentPorts/TestFrameWorkComponentPorts.ts'
import type * as Preview from '../TestFrameWorkComponentPreview/TestFrameWorkComponentPreview.ts'
import type * as Problems from '../TestFrameWorkComponentProblems/TestFrameWorkComponentProblems.ts'
import type * as ProcessExplorer from '../TestFrameWorkComponentProcessExplorer/TestFrameWorkComponentProcessExplorer.ts'
import type * as QuickPick from '../TestFrameWorkComponentQuickPick/TestFrameWorkComponentQuickPick.ts'
import type * as Randomization from '../TestFrameWorkComponentRandomization/TestFrameWorkComponentRandomization.ts'
import type * as RecentlyOpened from '../TestFrameWorkComponentRecentlyOpened/TestFrameWorkComponentRecentlyOpened.ts'
import type * as References from '../TestFrameWorkComponentReferences/TestFrameWorkComponentReferences.ts'
import type * as RunAndDebug from '../TestFrameWorkComponentRunAndDebug/TestFrameWorkComponentRunAndDebug.ts'
import type * as RunningExtensions from '../TestFrameWorkComponentRunningExtensions/TestFrameWorkComponentRunningExtensions.ts'
import type * as Search from '../TestFrameWorkComponentSearch/TestFrameWorkComponentSearch.ts'
import type * as SecretsView from '../TestFrameWorkComponentSecretsView/TestFrameWorkComponentSecretsView.ts'
import type * as Settings from '../TestFrameWorkComponentSettings/TestFrameWorkComponentSettings.ts'
import type * as SettingsView from '../TestFrameWorkComponentSettingsView/TestFrameWorkComponentSettingsView.ts'
import type * as SideBar from '../TestFrameWorkComponentSideBar/TestFrameWorkComponentSideBar.ts'
import type * as SourceControl from '../TestFrameWorkComponentSourceControl/TestFrameWorkComponentSourceControl.ts'
import type * as StatusBar from '../TestFrameWorkComponentStatusBar/TestFrameWorkComponentStatusBar.ts'
import type * as TitleBarMenuBar from '../TestFrameWorkComponentTitleBarMenuBar/TestFrameWorkComponentTitleBarMenuBar.ts'
import type * as Url from '../TestFrameWorkComponentUrl/TestFrameWorkComponentUrl.ts'
import type * as VideoPreview from '../TestFrameWorkComponentVideoPreview/TestFrameWorkComponentVideoPreview.ts'
import type * as WebView from '../TestFrameWorkComponentWebView/TestFrameWorkComponentWebView.ts'
import type * as WorkersView from '../TestFrameWorkComponentWorkersView/TestFrameWorkComponentWorkersView.ts'
import type * as Workspace from '../TestFrameWorkComponentWorkspace/TestFrameWorkComponentWorkspace.ts'
import type * as Wsl from '../TestFrameWorkComponentWsl/TestFrameWorkComponentWsl.ts'

type IFileSystem = Omit<typeof FileSystem, 'loadFixture'> & {
  readonly loadFixture: (url: string) => Promise<string>
}

type IBaseUrl = {
  readonly getBaseUrl: () => string
}

export interface Api {
  About: typeof About
  ActivityBar: typeof ActivityBar
  Audio: typeof Audio
  BaseUrl: IBaseUrl
  CacheWorker: typeof CacheWorker
  Chat: typeof Chat
  ChatDebug: typeof ChatDebug
  ChatView2: typeof ChatView2
  ClipBoard: typeof ClipBoard
  ColorPicker: typeof ColorPicker
  ColorTheme: typeof ColorTheme
  Command: typeof Command
  ComponentState: typeof ComponentState
  ContextMenu: typeof ContextMenu
  Devcontainer: typeof Devcontainer
  Developer: typeof Developer
  Dialog: typeof Dialog
  DiffView: typeof DiffView
  Dom: typeof Dom
  DragAndDrop: typeof DragAndDrop
  Editor: typeof Editor
  EditorCompletion: typeof EditorCompletion
  EditorHover: typeof EditorHover
  EditorRename: typeof EditorRename
  EditorSourceAction: typeof EditorSourceAction
  expect: typeof expect
  Explorer: typeof Explorer
  Extension: typeof Extension
  ExtensionDetail: typeof ExtensionDetail
  ExtensionSearch: typeof ExtensionSearch
  FileSystem: IFileSystem
  FindWidget: typeof FindWidget
  getTmpDir: typeof getTmpDir
  Git: typeof Git
  IconTheme: typeof IconTheme
  IframeInspector: typeof IframeInspector
  KeyBindingsEditor: typeof KeyBindingsEditor
  KeyBoard: typeof KeyBoard
  LanguageModels: typeof LanguageModels
  Layout: typeof Layout
  Locator: typeof Locator
  Main: typeof Main
  MarkdownPreview: typeof MarkdownPreview
  Open: typeof Open
  OriginPrivateFileSystem: typeof OriginPrivateFileSystem
  Outline: typeof Outline
  Output: typeof Output
  Panel: typeof Panel
  Platform: typeof Platform
  Ports: typeof Ports
  Preview: typeof Preview
  Problems: typeof Problems
  ProcessExplorer: typeof ProcessExplorer
  QuickPick: typeof QuickPick
  Randomization: typeof Randomization
  RecentlyOpened: typeof RecentlyOpened
  References: typeof References
  RunAndDebug: typeof RunAndDebug
  RunningExtensions: typeof RunningExtensions
  Search: typeof Search
  SecretsView: typeof SecretsView
  Settings: typeof Settings
  SettingsView: typeof SettingsView
  SideBar: typeof SideBar
  SourceControl: typeof SourceControl
  StatusBar: typeof StatusBar
  test: typeof test
  TitleBarMenuBar: typeof TitleBarMenuBar
  Url: typeof Url
  VideoPreview: typeof VideoPreview
  WebView: typeof WebView
  WorkersView: typeof WorkersView
  Workspace: typeof Workspace
  Wsl: typeof Wsl
}
