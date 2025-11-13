import { app, BrowserWindow } from "electron";
import path from "path";

let win: BrowserWindow | null;

function createWindow() {
  win = new BrowserWindow({
    width: 1300,
    height: 800,
    backgroundColor: "#0f172a",
    autoHideMenuBar: true, // hides File/Edit menu for cleaner look
    webPreferences: {
      contextIsolation: true,
    },
  });

  const startUrl =
    process.env.NODE_ENV === "development"
      ? "http://localhost:3000"
      : `file://${path.join(__dirname, "../out/index.html")}`;

  win.loadURL(startUrl);

  win.on("closed", () => {
    win = null;
  });
}

app.whenReady().then(createWindow);

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") app.quit();
});

app.on("activate", () => {
  if (BrowserWindow.getAllWindows().length === 0) createWindow();
});
