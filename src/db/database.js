const { app } = require('electron');
const path = require('path');
const Database = require('better-sqlite3');

class AppDataBase {
  constructor() {
    // Full path to the database file in userData
    const dbPath = path.join(app.getPath('userData'), 'app.sqlite');

    // Open (or create) the database
    this.db = new Database(dbPath);

    // Use WAL mode for better concurrency (allows simultaneous reads/writes)
    this.db.pragma('journal_mode = WAL');

    console.log('Database path:', dbPath);
  }

  /** ----------------- INITIALIZE DATABASE ----------------- */
  setUpDatabase() {
    // Ligne table
    this.db.exec(`
      CREATE TABLE IF NOT EXISTS ligne (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        nom TEXT NOT NULL
      );
    `);

    // Test table
    this.db.exec(`
      CREATE TABLE IF NOT EXISTS test (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        nom TEXT NOT NULL,
        ligneId INTEGER NOT NULL,
        FOREIGN KEY (ligneId) REFERENCES ligne(id) ON DELETE CASCADE
      );
    `);

    // PC table
    this.db.exec(`
      CREATE TABLE IF NOT EXISTS pc (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        reference TEXT NOT NULL,
        etat TEXT,
        testId INTEGER NOT NULL,
        FOREIGN KEY (testId) REFERENCES test(id) ON DELETE CASCADE
      );
    `);

    // User table
    this.db.exec(`
      CREATE TABLE IF NOT EXISTS utilisateur (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        nom TEXT PRIMARY KEY,
        mdp TEXT NOT NULL,
        role TEXT NOT NULL CHECK (role IN ('user', 'admin'))
      );
    `);

    // Insert default admin if it doesn't exist
    const admin = this.db.prepare('SELECT * FROM utilisateur WHERE nom = ?').get('Admin');
    if (!admin) {
      this.registerUser('Admin','admin123', 'admin');
    }

    console.log('Database initialized!');
  }

  /** ----------------- LIGNE CRUD ----------------- */
  addLigne(nom) {
    this.db.exec(`INSERT INTO ligne (nom) VALUES ('${nom}')`);
  }

  editLigne(nom, id) {
    this.db.exec(`UPDATE ligne SET nom = '${nom}' WHERE id = ${id}`);
  }

  deleteLigne(id) {
    this.db.exec(`DELETE FROM ligne WHERE id = ${id}`);
  }
  deleteLigneArch(id) {
    this.db.exec(`DELETE FROM ligne_archive WHERE id = ${id}`);
  }
 /** ----------------- ARCHIVE FUNCTIONS ----------------- */

archiveLigne(id) {
  const archive = this.db.transaction((ligneId) => {

    // Archive ligne
    this.db.prepare(`
      INSERT INTO ligne_archive (id,nom)
      SELECT id,nom FROM ligne WHERE id = ?
    `).run(ligneId);

    // Archive all tests linked to this ligne
    this.db.prepare(`
      INSERT INTO test_archive (id,nom, ligne_id)
      SELECT id,nom, ligneId
      FROM test
      WHERE ligneId = ?
    `).run(ligneId);

    // Archive all PCs linked to this ligne
    this.db.prepare(`
      INSERT INTO pc_archive (id,nom, ligneid, testid, dispo)
      SELECT id,nom, ligneId, testId, dispo
      FROM pc
      WHERE ligneId = ?
    `).run(ligneId);

    // Delete original PCs, tests, and ligne
    this.db.prepare(`DELETE FROM pc WHERE ligneId = ?`).run(ligneId);
    this.db.prepare(`DELETE FROM test WHERE ligneId = ?`).run(ligneId);
    this.db.prepare(`DELETE FROM ligne WHERE id = ?`).run(ligneId);

  });

  archive(id);
}

archiveTest(id, ligneId) {
  const archive = this.db.transaction((testId, lid) => {

    // Archive the parent ligne if not already archived
    this.db.prepare(`
      INSERT OR IGNORE INTO ligne_archive (id,nom)
      SELECT id,nom FROM ligne WHERE id = ?
    `).run(lid);

    // Archive the test
    this.db.prepare(`
      INSERT INTO test_archive (id,nom, ligne_id)
      SELECT id,nom, ligneId
      FROM test
      WHERE id = ? AND ligneId = ?
    `).run(testId, lid);

    // Archive all PCs linked to this test
    this.db.prepare(`
      INSERT INTO pc_archive (id,nom, ligneid, testid, dispo)
      SELECT id,nom, ligneId, testId, dispo
      FROM pc
      WHERE testId = ? AND ligneId = ?
    `).run(testId, lid);

    // Delete original PCs and test
    this.db.prepare(`DELETE FROM pc WHERE testId = ? AND ligneId = ?`).run(testId, lid);
    this.db.prepare(`DELETE FROM test WHERE id = ? AND ligneId = ?`).run(testId, lid);

  });

  archive(id, ligneId);
}

archivePC(id, ligneId, testId) {
  const archive = this.db.transaction((pcId, lid, tid) => {

    // Archive parent ligne and test if not already archived
    this.db.prepare(`
      INSERT OR IGNORE INTO ligne_archive (id,nom)
      SELECT id,nom FROM ligne WHERE id = ?
    `).run(lid);

    this.db.prepare(`
      INSERT OR IGNORE INTO test_archive (id,nom, ligne_id)
      SELECT id,nom, ligneId
      FROM test
      WHERE id = ? AND ligneId = ?
    `).run(tid, lid);

    // Archive the PC
    this.db.prepare(`
      INSERT INTO pc_archive (id,nom, ligneid, testid, dispo)
      SELECT id,nom, ligneId, testId, dispo
      FROM pc
      WHERE id = ? AND ligneId = ? AND testId = ?
    `).run(pcId, lid, tid);

    // Delete original PC
    this.db.prepare(`
      DELETE FROM pc
      WHERE id = ? AND ligneId = ? AND testId = ?
    `).run(pcId, lid, tid);

  });

  archive(id, ligneId, testId);
}
getLigne(id) {
    return this.db.prepare('SELECT * FROM ligne WHERE id = ?').get(id);
  }
  getAllLigne() {
    return this.db.prepare('SELECT * FROM ligne').all();
  }
  
  getAllLigneArch() {
    return this.db.prepare('SELECT * FROM ligne_archive').all();
  }
  /** ----------------- Test CRUD ----------------- */
  getAllTest(lid) {
    return this.db.prepare('SELECT * FROM test WHERE ligneId = ?').all(lid);
  }
  getAllTestArch(lid) {
    return this.db.prepare('SELECT * FROM test_archive WHERE ligne_id = ?').all(lid);
  }
 deleteTest(id, lid) {
  return this.db
    .prepare("DELETE FROM test WHERE id = ? AND ligneId = ?")
    .run(id, lid);
}
deleteTestArch(id, lid) {
  return this.db
    .prepare("DELETE FROM test_archive WHERE id = ? AND ligneId = ?")
    .run(id, lid);
}
deleteTestArch(id, lid) {
  return this.db
    .prepare("DELETE FROM test_archive WHERE id = ? AND ligneId = ?")
    .run(id, lid);
}

addTest(nom, lid) {
  return this.db
    .prepare("INSERT INTO test (nom, ligneId) VALUES (?, ?)")
    .run(nom, lid);
}

updateTest(id, nom, lid) {
  return this.db
    .prepare("UPDATE test SET nom = ? WHERE id = ? AND ligneId = ?")
    .run(nom, id, lid);
}



  
/** ----------------- PC CRUD ----------------- */
  getAllPCs(ligneId, testId) {
  return this.db
    .prepare("SELECT * FROM pc WHERE ligneId = ? AND testId = ?")
    .all(ligneId, testId);
}
getAllPCsArch(ligneId, testId) {
  return this.db
    .prepare("SELECT * FROM pc_archive WHERE ligneid = ? AND testid = ?")
    .all(ligneId, testId);
}
deletePC(id, ligneId, testId) {
  return this.db
    .prepare("DELETE FROM pc WHERE id = ? AND ligneId = ? AND testId = ?")
    .run(id, ligneId, testId);
}
deletePCArch(id, ligneId, testId) {
  return this.db
    .prepare("DELETE FROM pc_archive WHERE id = ? AND ligneId = ? AND testId = ?")
    .run(id, ligneId, testId);
}
addPC(nom, ligneId, testId, dispo = 1) {
  return this.db
    .prepare(
      "INSERT INTO pc (nom, ligneId, testId, dispo) VALUES (?, ?, ?, ?)"
    )
    .run(nom, ligneId, testId, dispo);
}
updatePC(id, nom, ligneId, testId, dispo) {
  return this.db
    .prepare(
      "UPDATE pc SET nom = ?, dispo = ? WHERE id = ? AND ligneId = ? AND testId = ?"
    )
    .run(nom, dispo, id, ligneId, testId);
}
getPC(nom){
  return this.db.prepare(`
    SELECT pc.nom as nomp, test.nom as nomt, ligne.nom as noml, pc.dispo
    FROM pc
    JOIN test  ON pc.testId = test.id
    JOIN ligne ON test.ligneId = ligne.id
    WHERE nomp LIKE ?
  `).all(`%${nom}%`);
}


   

  /** ----------------- Gestion USER ----------------- */
  registerUser(nom, mdp, role = 'user') {
  // Escape single quotes if using exec(), or just use prepare with placeholders
  const safeNom = nom.replace(/'/g, "''");
  const safeMdp = mdp.replace(/'/g, "''");
  const safeRole = role.replace(/'/g, "''");

  // Check if email already exists
  const existing = this.db.prepare(`
    SELECT * FROM utilisateur WHERE nom = ?
  `).get(nom);

  if (existing) {
    return { success: false, message: 'nom déjà existant !' };
  }
  console.log(nom,mdp,role);

  // If not exists, insert new user
  this.db.exec(`
    INSERT INTO utilisateur (nom, mdp, role)
    VALUES ('${safeNom}', '${safeMdp}', '${safeRole}')
  `);

  return { success: true };
}


  login(nom, mdp) {
    const stmt = this.db.prepare(`
      SELECT * FROM utilisateur
      WHERE nom = ? AND mdp = ?
    `);
    const user = stmt.get(nom, mdp);
    return user || null;
  }

  changeRole(nom, role) {
    return this.db
        .prepare("UPDATE utilisateur SET role = ? WHERE nom = ?")
        .run(role, nom);
}

supprimerUser(nom) {
    return this.db
        .prepare("DELETE FROM utilisateur WHERE nom = ? ").run(nom);
        
}

listeUsers() {
    return this.db
        .prepare("SELECT * FROM utilisateur")
        .all();
}

 getAllTestArch1(lid,id) {
  return this.db.prepare(`
    SELECT 
      la.id AS ligneId,
      la.nom AS ligneNom,
      ta.id AS testId,
      ta.nom AS testNom
    FROM test_archive ta
    JOIN ligne_archive la ON ta.ligne_id = la.id
    WHERE la.id = ? and ta.id = ? limit 1
  `).get(lid,id);
}
getAllPCArch1(lid,tid,id) {
  return this.db.prepare(`
    SELECT 
      la.id AS ligneId,
      la.nom AS ligneNom,
      ta.id AS testId,
      ta.nom AS testNom,
      p.id as pcId,
      p.nom as pcNom,
      p.dispo as dispo
    FROM pc_archive p
    Join test_archive ta on p.testid=ta.id
    JOIN ligne_archive la ON ta.ligne_id = la.id 
    WHERE la.id = ? and ta.id = ? and p.id = ? limit 1
  `).get(lid,tid,id);
}
}

    

  

module.exports = AppDataBase;
