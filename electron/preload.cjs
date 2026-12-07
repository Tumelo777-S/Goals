const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('rootedDesktop', {
  enabled: true,
  request: (url, options = {}) => ipcRenderer.invoke('rooted:api-request', {
    url,
    method: options.method || 'GET',
    body: options.body || null
  })
});
