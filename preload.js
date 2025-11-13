const { contextBridge } = require("electron");

// Minimal secure bridge. Add methods here if you need IPC.
contextBridge.exposeInMainWorld("electronAPI", {
  // placeholder
});
