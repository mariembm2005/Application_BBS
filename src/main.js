const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('path');
const { execFile } = require('child_process');
const AppDataBase = require('./db/database');

let db;

function createWindow() {
  const mainWindow = new BrowserWindow({
    width: 800,
    height: 600,
    icon: path.join(__dirname, 'sagem.png'),
    webPreferences: {
        preload: MAIN_WINDOW_PRELOAD_WEBPACK_ENTRY


    }
  });

  mainWindow.loadURL(MAIN_WINDOW_WEBPACK_ENTRY);

  mainWindow.webContents.openDevTools();
}

app.whenReady().then(() => {
  db = new AppDataBase();
  db.setUpDatabase();
  createWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});

// IPC
ipcMain.handle('register-user', (_, data) => {
  const { nom, mdp } = data;
  try {
    const result = db.registerUser(nom, mdp);
    return result; // <-- must return {success:true} or {success:false, message:...}
  } catch (err) {
    return { success: false, message: err.message };
  }
});


ipcMain.handle('login-user', (_, data) => {
  const { nom, mdp } = data;
  const user = db.login(nom, mdp);
  if (!user) return { success: false, message: 'Wrong credentials!' };
  return { success: true, user };
});

ipcMain.handle('get-lignes',()=>{
return db.getAllLigne();

});

ipcMain.handle('del-lignes',(_, id)=>{
  return db.deleteLigne(id);
})
ipcMain.handle('del-lignes-arch',(_, id)=>{
  return db.deleteLigneArch(id);
})

ipcMain.handle('add-ligne',(_, nom)=>{
  return db.addLigne(nom);
})

ipcMain.handle('mod-lignes',(_, data)=>{
  const {nom,id} = data
  db.editLigne(nom,id);
})

ipcMain.handle('get-tests',(_,lid)=>{
  return db.getAllTest(lid);
})

ipcMain.handle('del-test', (_, data) => {
  const { id, lid } = data;

  if (!id || !lid) {
    throw new Error("id ou lid manquant");
  }

  return db.deleteTest(id, lid);
});



ipcMain.handle('add-test', (_, data) => {
  const { nom, lid } = data;

  if (!nom || !lid) {
    throw new Error("nom ou lid manquant");
  }

  return db.addTest(nom, lid);
});


ipcMain.handle('mod-test', (_, data) => {
  const { nom, id, lid } = data;

  if (!nom || !id || !lid) {
    throw new Error("paramètres manquants");
  }

  return db.updateTest(id, nom, lid);
});

ipcMain.handle("get-all-pcs", async (_, data) => {
  const { ligneId, testId } = data;
  return db.getAllPCs(ligneId, testId);
});

ipcMain.handle("del-pc", async (_, data) => {
  const { id, ligneId, testId } = data;
  return db.deletePC(id, ligneId, testId);
});

ipcMain.handle("add-pc", async (_, data) => {
  const { nom, ligneId, testId, dispo } = data;
  return db.addPC(nom, ligneId, testId, dispo);
});

ipcMain.handle("mod-pc", async (_, data) => {
  const { id, nom, ligneId, testId, dispo } = data;
  return db.updatePC(id, nom, ligneId, testId, dispo);
});

ipcMain.handle("get-pc",async(_,nom)=>{
  return db.getPC(nom);
});


ipcMain.handle("liste-users", async() => {
    return db.listeUsers();
});

ipcMain.handle("delete-user", async(_,nom) => {
    return db.supprimerUser(nom);
});

ipcMain.handle("change-role", async(_,data) => {
  const {nom,role} = data;
    return db.changeRole(nom, role);
});


ipcMain.handle("ligne-archive", (_, id) => {
  return db.archiveLigne(id);
});

// 📌 ARCHIVE TEST
ipcMain.handle("test-archive", (_, { id, ligneId }) => {
  return db.archiveTest(id, ligneId);
});

ipcMain.handle("pc-archive", (_, { id, ligneId, testId }) => {
  return db.archivePC(id, ligneId, testId);
});

// 📂 GET ALL ARCHIVES
ipcMain.handle("ligneArch-getAll", () => {
  return db.getAllLigneArch();
});


ipcMain.handle("testArch-getAll", (_,ligneid) => {
  return db.getAllTestArch(ligneid);
});

ipcMain.handle("testArch-getAll1",(_,{lid,id})=>{
  return db.getAllTestArch1(lid,id);
});

ipcMain.handle("PCArch-getAll1",(_,{lid,tid,id})=>{
  return db.getAllPCArch1(lid,tid,id);
})

ipcMain.handle("pcArch-getAll", (_,data) => {
  const { ligneId, testId } = data;
  return db.getAllPCsArch(ligneId,testId);
});



//const exePath = path.join(__dirname, "application_BBS.exe");
const exePath = "C:\\docs\\9raya\\L2\\stage perfectionnement\\app\\application_BBS.exe";
execFile(exePath, (error, stdout, stderr) => {
  if (error) {
    console.error('Error executing file:', error);
    return;
  }
  console.log('stdout:', stdout);
  console.error('stderr:', stderr);
});


