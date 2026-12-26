
const {
  app,
  BrowserWindow,
  utilityProcess
} = require("electron");

const path = require("node:path");

const HOST = "127.0.0.1";
const PORT = 3210;
const APP_URL = `http://${HOST}:${PORT}`;

let nextServer = null;

async function waitForServer() {
  for (let attempt = 0; attempt < 60; attempt++) {
    try {
      const response = await fetch(APP_URL, {
        signal: AbortSignal.timeout(1000)
      });

      if (response.ok) {
        return;
      }
    } catch {
      // Server is still starting.
    }

    await new Promise(resolve => setTimeout(resolve, 500));
  }

  throw new Error("Next.js server failed to start");
}

function startNextServer() {
  const serverDirectory = path.join(
    process.resourcesPath,
    "next-app"
  );

  const serverPath = path.join(
    serverDirectory,
    "server.js"
  );

  nextServer = utilityProcess.fork(
    serverPath,
    [],
    {
      cwd: serverDirectory,
      env: {
        ...process.env,
        NODE_ENV: "production",
        HOSTNAME: HOST,
        PORT: String(PORT)
      }
    }
  );

  return waitForServer();
}

async function createWindow() {
  const win = new BrowserWindow({
    width: 1200,
    height: 800,

    minWidth: 800,
    minHeight: 600,

    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      sandbox: true
    }
  });

  if (app.isPackaged) {
    await win.loadURL(APP_URL);
  } else {
    await win.loadURL("http://localhost:3000");
  }
}

app.whenReady().then(async () => {
  try {
    // Production: start the bundled Next.js server.
    if (app.isPackaged) {
      await startNextServer();
    }

    await createWindow();

  } catch (error) {
    console.error("Application startup failed:", error);
    app.quit();
  }
});

app.on("before-quit", () => {
  if (nextServer) {
    nextServer.kill();
    nextServer = null;
  }
});

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") {
    app.quit();
  }
});
