// preload.js
//secure bridge between the two
const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('api', {
  register: (nom, mdp) => ipcRenderer.invoke('register-user', { nom, mdp}),
  login: (nom, mdp) => ipcRenderer.invoke('login-user', { nom, mdp }),
  consulterLignes : ()=>ipcRenderer.invoke('get-lignes'),
  SupprimerLigne : (id)=>ipcRenderer.invoke('del-lignes',id),
  SupprimerLigneArch : (id)=>ipcRenderer.invoke('del-lignes-arch',id),
  archiveLigne: (id) => ipcRenderer.invoke("ligne-archive", id),
  AjouterLigne : (nom,lid)=>ipcRenderer.invoke('add-ligne',nom),
  ModifierLigne : (nom,id)=>ipcRenderer.invoke('mod-lignes',{ nom, id }),
  getAllLigneArch: () => ipcRenderer.invoke("ligneArch-getAll"),
  consulterTests : (lid)=>ipcRenderer.invoke('get-tests',lid),
  SupprimerTest: (id, lid) =>
  ipcRenderer.invoke('del-test', {
    id: Number(id),
    lid: Number(lid)
  }),
  SupprimerTestArch: (id, lid) =>
  ipcRenderer.invoke('del-test-arch', {
    id: Number(id),
    lid: Number(lid)
  }),

AjouterTest: (nom, lid) =>
  ipcRenderer.invoke('add-test', {
    nom,
    lid: Number(lid)
  }),

ModifierTest: (nom, id, lid) =>
  ipcRenderer.invoke('mod-test', {
    nom,
    id: Number(id),
    lid: Number(lid)
  }),
  archiveTest: (id, ligneId) =>
    ipcRenderer.invoke("test-archive", { id, ligneId }),
  getAllTestArch: (lid) => ipcRenderer.invoke("testArch-getAll",lid),
  getAllTestArch1: (lid,id) => ipcRenderer.invoke("testArch-getAll1",{lid,id}),
getAllPCArch1: (lid,tid,id) => ipcRenderer.invoke("PCArch-getAll1",{lid,tid,id}),
  


  getAllPCs: (ligneId, testId) =>
    ipcRenderer.invoke("get-all-pcs", { ligneId, testId }),

  SupprimerPC: (id, ligneId, testId) =>
    ipcRenderer.invoke("del-pc", { id, ligneId, testId }),
  SupprimerPCArch: (id, ligneId, testId) =>
    ipcRenderer.invoke("del-pc-arch", { id, ligneId, testId }),

 AjouterPC: (nom, ligneId, testId, dispo = 1) =>
  ipcRenderer.invoke('add-pc', { nom, ligneId, testId, dispo }),


  ModifierPC: (id, nom, ligneId, testId, dispo) =>
    ipcRenderer.invoke("mod-pc", { id, nom, ligneId, testId, dispo }),
  ConsulterPC : (nom)=>ipcRenderer.invoke("get-pc",nom),
  archivePC: (id, ligneId, testId) =>
    ipcRenderer.invoke("pc-archive", { id, ligneId, testId }),
  getAllPCArch: (ligneId, testId) => ipcRenderer.invoke("pcArch-getAll",{ ligneId, testId }),
  listeUsers: () => ipcRenderer.invoke("liste-users"),
    supprimerUser: (nom) => ipcRenderer.invoke("delete-user", nom),
    changeRole: (nom, role) => ipcRenderer.invoke("change-role", {nom, role}),
    

  
  

    
 

 
  



});
