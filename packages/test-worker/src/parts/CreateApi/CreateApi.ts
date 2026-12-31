import type { Api } from '../Api/Api.ts'
import { expect, getTmpDir, Locator, test } from '../TestFrameWork/TestFrameWork.ts'
import { ColorPicker, DiffView } from '../TestFrameWorkComponent/TestFrameWorkComponent.ts'
import * as About from '../TestFrameWorkComponentAbout/TestFrameWorkComponentAbout.ts'
import * as ActivityBar from '../TestFrameWorkComponentActivityBar/TestFrameworkComponentActivityBar.ts'
import * as Audio from '../TestFrameWorkComponentAudio/TestFrameWorkComponentAudio.ts'
import * as CacheWorker from '../TestFrameWorkComponentCacheWorker/TestFrameWorkComponentCacheWorker.ts'
import * as Chat from '../TestFrameWorkComponentChat/TestFrameWorkComponentChat.ts'
import * as ChatDebug from '../TestFrameWorkComponentChatDebug/TestFrameWorkComponentChatDebug.ts'
import * as ChatView2 from '../TestFrameWorkComponentChatView2/TestFrameWorkComponentChatView2.ts'
import * as ClipBoard from '../TestFrameWorkComponentClipBoard/TestFrameworkComponentClipBoard.ts'
import * as ColorTheme from '../TestFrameWorkComponentColorTheme/TestFrameWorkComponentColorTheme.ts'
import * as Command from '../TestFrameWorkComponentCommand/TestFrameWorkComponentCommand.ts'
import * as ComponentState from '../TestFrameWorkComponentComponentState/TestFrameWorkComponentComponentState.ts'
import * as ContextMenu from '../TestFrameWorkComponentContextMenu/TestFrameWorkComponentContextMenu.ts'
import * as Devcontainer from '../TestFrameWorkComponentDevcontainer/TestFrameWorkComponentDevcontainer.ts'
import * as Developer from '../TestFrameWorkComponentDeveloper/TestFrameWorkComponentDeveloper.ts'
import * as Dialog from '../TestFrameWorkComponentDialog/TestFrameWorkComponentDialog.ts'
import * as Dom from '../TestFrameWorkComponentDom/TestFrameWorkComponentDom.ts'
import * as DragAndDrop from '../TestFrameWorkComponentDragAndDrop/TestFrameWorkComponentDragAndDrop.ts'
import * as Editor from '../TestFrameWorkComponentEditor/TestFrameWorkComponentEditor.ts'
import * as EditorCompletion from '../TestFrameWorkComponentEditorCompletion/TestFrameWorkComponentEditorCompletion.ts'
import * as EditorHover from '../TestFrameWorkComponentEditorHover/TestFrameWorkComponentEditorHover.ts'
import * as EditorRename from '../TestFrameWorkComponentEditorRename/TestFrameWorkComponentEditorRename.ts'
import * as EditorSourceAction from '../TestFrameWorkComponentEditorSourceAction/TestFrameWorkComponentEditorSourceAction.ts'
import * as Explorer from '../TestFrameWorkComponentExplorer/TestFrameWorkComponentExplorer.ts'
import * as Extension from '../TestFrameWorkComponentExtension/TestFrameWorkComponentExtension.ts'
import * as ExtensionDetail from '../TestFrameWorkComponentExtensionDetail/TestFrameWorkComponentExtensionDetail.ts'
import * as ExtensionSearch from '../TestFrameWorkComponentExtensionSearch/TestFrameWorkComponentExtensionSearch.ts'
import * as FileSystem from '../TestFrameWorkComponentFileSystem/TestFrameWorkComponentFileSystem.ts'
import * as FindWidget from '../TestFrameWorkComponentFindWidget/TestFrameWorkComponentFindWidget.ts'
import * as Git from '../TestFrameWorkComponentGit/TestFrameWorkComponentGit.ts'
import * as IconTheme from '../TestFrameWorkComponentIconTheme/TestFrameWorkComponentIconTheme.ts'
import * as IframeInspector from '../TestFrameWorkComponentIframeInspector/TestFrameWorkComponentIframeInspector.ts'
import * as KeyBindingsEditor from '../TestFrameWorkComponentKeyBindingsEditor/TestFrameWorkComponentKeyBindingsEditor.ts'
import * as KeyBoard from '../TestFrameWorkComponentKeyBoard/TestFrameWorkComponentKeyBoard.ts'
import * as LanguageModels from '../TestFrameWorkComponentLanguageModels/TestFrameWorkComponentLanguageModels.ts'
import * as Layout from '../TestFrameWorkComponentLayout/TestFrameWorkComponentLayout.ts'
import * as Main from '../TestFrameWorkComponentMain/TestFrameWorkComponentMain.ts'
import * as MarkdownPreview from '../TestFrameWorkComponentMarkdownPreview/TestFrameWorkComponentMarkdownPreview.ts'
import * as Open from '../TestFrameWorkComponentOpen/TestFrameworkComponentOpen.ts'
import * as OriginPrivateFileSystem from '../TestFrameWorkComponentOriginPrivateFileSystem/TestFrameWorkComponentOriginPrivateFileSystem.ts'
import * as Outline from '../TestFrameWorkComponentOutline/TestFrameWorkComponentOutline.ts'
import * as Output from '../TestFrameWorkComponentOutput/TestFrameWorkComponentOutput.ts'
import * as Panel from '../TestFrameWorkComponentPanel/TestFrameWorkComponentPanel.ts'
import * as Platform from '../TestFrameWorkComponentPlatform/TestFrameWorkComponentPlatform.ts'
import * as Ports from '../TestFrameWorkComponentPorts/TestFrameWorkComponentPorts.ts'
import * as Preview from '../TestFrameWorkComponentPreview/TestFrameWorkComponentPreview.ts'
import * as Problems from '../TestFrameWorkComponentProblems/TestFrameWorkComponentProblems.ts'
import * as ProcessExplorer from '../TestFrameWorkComponentProcessExplorer/TestFrameWorkComponentProcessExplorer.ts'
import * as QuickPick from '../TestFrameWorkComponentQuickPick/TestFrameWorkComponentQuickPick.ts'
import * as Randomization from '../TestFrameWorkComponentRandomization/TestFrameWorkComponentRandomization.ts'
import * as RecentlyOpened from '../TestFrameWorkComponentRecentlyOpened/TestFrameWorkComponentRecentlyOpened.ts'
import * as References from '../TestFrameWorkComponentReferences/TestFrameWorkComponentReferences.ts'
import * as RunAndDebug from '../TestFrameWorkComponentRunAndDebug/TestFrameWorkComponentRunAndDebug.ts'
import * as RunningExtensions from '../TestFrameWorkComponentRunningExtensions/TestFrameWorkComponentRunningExtensions.ts'
import * as Search from '../TestFrameWorkComponentSearch/TestFrameWorkComponentSearch.ts'
import * as SecretsView from '../TestFrameWorkComponentSecretsView/TestFrameWorkComponentSecretsView.ts'
import * as Settings from '../TestFrameWorkComponentSettings/TestFrameWorkComponentSettings.ts'
import * as SettingsView from '../TestFrameWorkComponentSettingsView/TestFrameWorkComponentSettingsView.ts'
import * as SideBar from '../TestFrameWorkComponentSideBar/TestFrameWorkComponentSideBar.ts'
import * as SourceControl from '../TestFrameWorkComponentSourceControl/TestFrameWorkComponentSourceControl.ts'
import * as StatusBar from '../TestFrameWorkComponentStatusBar/TestFrameWorkComponentStatusBar.ts'
import * as TitleBarMenuBar from '../TestFrameWorkComponentTitleBarMenuBar/TestFrameWorkComponentTitleBarMenuBar.ts'
import * as Url from '../TestFrameWorkComponentUrl/TestFrameWorkComponentUrl.ts'
import * as VideoPreview from '../TestFrameWorkComponentVideoPreview/TestFrameWorkComponentVideoPreview.ts'
import * as WebView from '../TestFrameWorkComponentWebView/TestFrameWorkComponentWebView.ts'
import * as WorkersView from '../TestFrameWorkComponentWorkersView/TestFrameWorkComponentWorkersView.ts'
import * as Workspace from '../TestFrameWorkComponentWorkspace/TestFrameWorkComponentWorkspace.ts'
import * as Wsl from '../TestFrameWorkComponentWsl/TestFrameWorkComponentWsl.ts'

export const createApi = (platform: number, assetDir: string): Api => {
  return {
    About,
    ActivityBar,
    Audio,
    BaseUrl: {
      getBaseUrl(): string {
        return assetDir
      },
    },
    CacheWorker,
    Chat,
    ChatDebug,
    ChatView2,
    ClipBoard,
    ColorPicker,
    ColorTheme,
    Command,
    ComponentState,
    ContextMenu,
    Devcontainer,
    Developer,
    Dialog,
    DiffView,
    Dom,
    DragAndDrop,
    Editor,
    EditorCompletion,
    EditorHover,
    EditorRename,
    EditorSourceAction,
    expect,
    Explorer,
    Extension,
    ExtensionDetail,
    ExtensionSearch,
    FileSystem: {
      ...FileSystem,
      loadFixture(url: string): Promise<string> {
        return FileSystem.loadFixture(platform, url)
      },
    },
    FindWidget,
    getTmpDir, // TODO maybe deprecate this or move to file system
    Git,
    IconTheme,
    IframeInspector,
    KeyBindingsEditor,
    KeyBoard,
    LanguageModels,
    Layout,
    Locator,
    Main,
    MarkdownPreview,
    Open,
    OriginPrivateFileSystem,
    Outline,
    Output,
    Panel,
    Platform,
    Ports,
    Preview,
    Problems,
    ProcessExplorer,
    QuickPick,
    Randomization,
    RecentlyOpened,
    References,
    RunAndDebug,
    RunningExtensions,
    Search,
    SecretsView,
    Settings,
    SettingsView,
    SideBar,
    SourceControl,
    StatusBar,
    test,
    TitleBarMenuBar,
    Url,
    VideoPreview,
    WebView,
    WorkersView,
    Workspace,
    Wsl,
  }
}
