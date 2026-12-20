// 未来乐谱 桌面客户端 —— preload
// ============================================================
// 只暴露最小接口给页面。默认 contextIsolation: true、nodeIntegration: false，
// 所以页面拿不到 node，也改不了主进程。
//
// 这里只做两件事：
//   1. 报告「当前在 App 内运行」—— 网页可以据此把「添加到桌面 / 下载 App」
//      之类的入口隐藏掉，避免 App 内再让用户装 App
//   2. 提供一个可选的桌面快捷键桥（Cmd/Ctrl + P 打印乐谱时，
//      Chromium 的默认打印对话框在 Electron 里不可用，需要走主进程）
const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('futureScoreDesktop', {
  isDesktop: true,
  platform: process.platform,
  version: process.env.npm_package_version || '1.0.0',
  // 打印当前页（乐谱打印是站内真实需求）
  print: () => ipcRenderer.send('app:print'),
});