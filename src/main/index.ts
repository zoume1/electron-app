// app app名字，BrowserWindow窗口  是一个创造函数
import { app, shell, BrowserWindow, ipcMain } from 'electron'
import { join } from 'path'
import { electronApp, optimizer, is } from '@electron-toolkit/utils'
import { execFile } from 'child_process' // 用于直接执行一个可执行文件
import icon from '../../resources/icon.png?asset'

function createWindow(): void {
  // Create the browser window.
  const mainWindow = new BrowserWindow({
    width: 900, //窗口长度  
    height: 670, //窗口宽度
    show: false,
    autoHideMenuBar: true, //自带的导航是否不展示
    ...(process.platform === 'linux' ? { icon } : {}),
    webPreferences: {
      preload: join(__dirname, '../preload/index.js'),
      sandbox: false
    }
  })

  mainWindow.on('ready-to-show', () => {
    mainWindow.show()
  })

  mainWindow.webContents.setWindowOpenHandler((details) => {
    shell.openExternal(details.url)
    return { action: 'deny' }
  })

  // HMR for renderer base on electron-vite cli.
  // Load the remote URL for development or the local html file for production.
  if (is.dev && process.env['ELECTRON_RENDERER_URL']) {
    mainWindow.loadURL(process.env['ELECTRON_RENDERER_URL'])
  } else {
    mainWindow.loadFile(join(__dirname, '../renderer/index.html'))
  }
}

// This method will be called when Electron has finished
// initialization and is ready to create browser windows.
// Some APIs can only be used after this event occurs.
app.whenReady().then(() => {
  // Set app user model id for windows
  electronApp.setAppUserModelId('com.electron')

  // Default open or close DevTools by F12 in development
  // and ignore CommandOrControl + R in production.
  // see https://github.com/alex8088/electron-toolkit/tree/master/packages/utils
  app.on('browser-window-created', (_, window) => {
    optimizer.watchWindowShortcuts(window)
  })

  // IPC test
  ipcMain.on('ping', () => console.log('pong'))

  createWindow()

  app.on('activate', function () {
    // On macOS it's common to re-create a window in the app when the
    // dock icon is clicked and there are no other windows open.
    if (BrowserWindow.getAllWindows().length === 0) createWindow()
  })
})

// 最后一个窗口被关闭时退出应用
app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit()
  }
})

// 主进程代码可扩展
// 你可以在这个文件继续写主进程相关代码，也可以把主进程功能拆分到其他文件再引入进来，方便项目结构管理。

// 监听 IPC 调用
// ipcMain.handle 用于注册一个异步的 IPC 处理器，监听渲染进程通过 ipcRenderer.invoke('run-python', args) 发来的请求。
// 'run-python' 是消息通道名。
// args 是渲染进程传过来的参数。
ipcMain.handle('run-python', async (_event, args) => {
  return new Promise((resolve, reject) => {
    const scriptPath = join(__dirname, '../../src/python/test.py')
    //  执行 Python 脚本
    //  用 Node.js 的 execFile 方法调用本地 Python 解释器，执行 test.py 脚本。
    // [scriptPath, ...(args || [])] 表示把脚本路径和参数一起传给 Python 脚本。
    // 回调函数有三个参数：error（错误信息）、stdout（标准输出）、stderr（标准错误输出）。
    execFile('python', [scriptPath, ...(args || [])], (error, stdout, stderr) => {
      if (error) {
        reject(stderr)
      } else {
        try {
          resolve(JSON.parse(stdout))
        } catch {
          resolve(stdout)
        }
      }
    })
     })
})
