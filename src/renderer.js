// renderer.js (frontend)
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import './index.css';
let arrT = JSON.parse(localStorage.getItem("arrT")) || [];
let arrP = JSON.parse(localStorage.getItem("arrP")) || [];
const appDiv = document.getElementById('app');
let currentUser = null;

function renderLandingPage() {
  appDiv.innerHTML = `
    <nav class="navbar navbar-expand-lg navbar-dark bg-dark">
      <div class="container-fluid">
        <a class="navbar-brand" href="#">Application BBS</a>
        <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
          <span class="navbar-toggler-icon"></span>
        </button>
        <div class="collapse navbar-collapse" id="navbarNav">
          <ul class="navbar-nav ms-auto">
            <li class="nav-item">
              <a class="nav-link active" href="#" id="getStartedBtn">Commencer</a>
            </li>
            <li class="nav-item">
              <a class="nav-link" href="#" id="aboutBtn">À propos</a>
            </li>
            <li class="nav-item">
              <a class="nav-link" href="#" id="contactBtn">Contact</a>
            </li>
          </ul>
        </div>
      </div>
    </nav>

    <div class="container text-center mt-5">
      <h1 class="display-4">Bienvenue sur l’application de gestion de l’atelier BBS – Sagemcom</h1>
      <p class="lead">Une solution dédiée à la consultation de la disponibilité des postes informatiques et à la gestion centralisée des ressources par les administrateurs.</p>
      <div class="mt-4">
        <button class="btn btn-primary btn-lg me-2" id="getStartedMain">Commencer</button>
        <button class="btn btn-outline-secondary btn-lg" id="aboutMain">En savoir plus</button>
      </div>
    </div>
    
    <footer class="bg-dark text-light text-center py-3 mt-5">
      &copy; 2026 application BBS. Tous droits réservés.
    </footer>
  `;

  // Événements pour les boutons
  document.getElementById('getStartedBtn').addEventListener('click', renderRegister);
  document.getElementById('getStartedMain').addEventListener('click', renderRegister);
  document.getElementById('aboutBtn').addEventListener('click', renderAbout);
  document.getElementById('aboutMain').addEventListener('click', renderAbout);
}

// Page À propos
function renderAbout() {
  appDiv.innerHTML = `
    <div class="container mt-5">
      <h2>À propos de application BBS</h2>
      <p>L’application de gestion de l’atelier BBS est un outil interne destiné à :</p>

<p>Les utilisateurs :

Consulter l’état et la disponibilité des postes informatiques

Accéder aux informations essentielles liées aux PC de l’atelier</p>

<p>Les administrateurs :

Gérer les utilisateurs de l’application

Administrer les lignes, les tests et les postes informatiques

Assurer le bon fonctionnement et la mise à jour des données</p>

<p>Cette solution vise à améliorer la visibilité, la traçabilité et la gestion des ressources informatiques, tout en contribuant à une meilleure organisation du travail au sein de l’atelier BBS.</p>
      <button class="btn btn-secondary mt-3" id="backBtn">Retour</button>
    </div>
  `;

  document.getElementById('backBtn').addEventListener('click', renderLandingPage);
}

function renderRegister() {
 appDiv.innerHTML = `
  <div class="container mt-5" style="max-width: 400px;">
    <h3 class="mb-4 text-center">Inscription</h3>

    <div class="mb-3">
      <label for="nom" class="form-label">Name</label>
      <input id="nom" type="text" class="form-control" placeholder="saisir votre nom" required>
    </div>
    
    <div class="mb-3">
      <label for="mdp" class="form-label">Password</label>
      <input id="mdp" type="password" class="form-control" placeholder="saisir mot de passe" required>
    </div>

    <div class="mb-3">
      <label for="mdpConfirm" class="form-label">Confirmer mot de passe</label>
      <input id="mdpConfirm" type="password" class="form-control" placeholder="confirmer mot de passe" required>
    </div>
    
    <div class="d-flex justify-content-between">
      <button id="btnRegister" class="btn btn-primary">Inscription</button>
      <button id="btnLoginPage" class="btn btn-secondary">aller au Connexion</button>
    </div>

    <p id="msg" class="mt-3 text-center text-danger"></p>
  </div>
`;


  document.getElementById('btnRegister').addEventListener('click', async () => {
    const nom = document.getElementById('nom').value;
    const mdp = document.getElementById('mdp').value;
    const mdpConfirm = document.getElementById("mdpConfirm").value;
    const msg = document.getElementById('msg');
    if(nom==="" && mdp===""){msg.textContent = "nom ou mdp vide!!! ";return;}
    if (mdp !== mdpConfirm) {
    msg.textContent = "Les mots de passe ne correspondent pas ";
    return;
  }

    try {
      const res = await window.api.register(nom, mdp);
      if (res.success) {
        msg.textContent = 'Compte crée';
        msg.className = 'text-success mt-3 text-center';
        renderLogin();
      } else {
        msg.textContent = res.message;
        msg.className = 'text-danger mt-3 text-center';
      }
    } catch (err) {
      msg.textContent = err.message;
      msg.className = 'text-danger mt-3 text-center';
    }
  });

  document.getElementById('btnLoginPage').addEventListener('click', renderLogin);
}

function renderLogin() {
  appDiv.innerHTML = `
    <div class="container mt-5" style="max-width: 400px;">
      <h3 class="mb-4 text-center">Connexion</h3>
      <div class="mb-3">
        <label for="nom" class="form-label">Nom</label>
        <input id="nom" type="email" class="form-control" placeholder="saisir votre nom" required>
      </div>
      <div class="mb-3">
        <label for="mdp" class="form-label">Password</label>
        <input id="mdp" type="password" class="form-control" placeholder="saisir mot de passe" required>
      </div>
      <div class="d-flex justify-content-between">
        <button id="btnLogin" class="btn btn-primary">Se connecter</button>
        <button id="btnRegisterPage" class="btn btn-secondary">aller au Register</button>
      </div>
      <p id="msg" class="mt-3 text-center"></p>
    </div>
  `;

  document.getElementById('btnLogin').addEventListener('click', async () => {
    const nom = document.getElementById('nom').value;
    const mdp = document.getElementById('mdp').value;
    const msg = document.getElementById('msg');
    if(nom==="" && mdp===""){msg.textContent = "nom ou mdp vide!!! ";msg.className = 'text-danger mt-3 text-center'; return;}
    try {
      const res = await window.api.login(nom, mdp);
      if (res.success) {
        currentUser = res.user;
        renderHome();
      } else {
        msg.textContent = "nom ou mot de passe incorrecte!";
        msg.className = 'text-danger mt-3 text-center';
      }
    } catch (err) {
      msg.textContent = err.message;
      msg.className = 'text-danger mt-3 text-center';
    }
  });

  document.getElementById('btnRegisterPage').addEventListener('click', renderRegister);
}

async function renderHome() {
  let resL;
  if (!currentUser) return;
  appDiv.innerHTML=`<nav class="navbar navbar-expand-lg bg-body-tertiary">
  <div class="container-fluid">
    <a class="navbar-brand" href="#">Application BBS</a>
    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarScroll" aria-controls="navbarScroll" aria-expanded="false" aria-label="Toggle navigation">
      <span class="navbar-toggler-icon"></span>
    </button>
    <div class="collapse navbar-collapse" id="navbarScroll">
      <ul class="navbar-nav me-auto my-2 my-lg-0 navbar-nav-scroll" style="--bs-scroll-height: 100px;">
        <li class="nav-item">
          <a class="nav-link active" id="btnLogout" href="#">Logout</a>
        </li>
        
       
      </ul>
      <form class="d-flex" role="search">
        <input class="form-control me-2" type="search" id="srchinp" placeholder="rechercher nom du pc" aria-label="Search"/>
        <button class="btn btn-outline-success" type="button" id="srch">rechercher</button>
      </form>
    </div>
  </div>
</nav>`
  appDiv.innerHTML += `<br>
    <div class="container mt-5">
      <h2 class="mb-4">Bienvenue, ${currentUser.nom} (${currentUser.role})</h2>
      <div id="content" class="p-3 border rounded"></div>
    </div>
  `;

 
    if(currentUser.role==="user" || currentUser.role==="admin"){


  const contentDiv = document.getElementById('content');
  contentDiv.innerHTML =
    currentUser.role === 'admin'
      ? '<p>Admin dashboard: gestionner des Lignes.</p>'
      : '<p>User dashboard: consulter lignes ici.</p>';
  
    const lignes = await window.api.consulterLignes();
      let ajouter = "";
      if(currentUser.role==="admin"){
        appDiv.innerHTML+=`<br><button class="btn btn-primary me-2" id="btnU">Gérer users</button><button class="btn btn-primary me-2" id="btnA">Listes archivés</button><br><br>`;
        
        ajouter = `<button class="btn btn-success me-2" id="btnAddL">Ajouter Ligne</button>`
          resL = lignes.map(ligne=>
      `<tr style="cursor:pointer;" data-id="${ligne.id}" data-name="${ligne.nom}"><td><p data-id="${ligne.id}" data-name="${ligne.nom}">${ligne.nom}</p>   <button class="btn btn-warning me-2 btnModL" data-id="${ligne.id}" data-name="${ligne.nom}">Modifier</button>
<button class="btn btn-danger me-2 btnSuppL" data-id="${ligne.id}">Archiver</button>
</td></tr>`
    ).join(""); 
      }
      else{
          resL = lignes.map(ligne=>
      `<tr style="cursor:pointer;" data-id="${ligne.id}" data-name="${ligne.nom}"><td><p data-id="${ligne.id}" data-name="${ligne.nom}">${ligne.nom}</p></td></tr>`
    ).join(""); 
      }
   

    
    
    appDiv.innerHTML += `
    <div class="container mt-4">
      <h3 class="mb-3">Liste des lignes</h3>
        ${ajouter}<br>
      <table class="table table-bordered table-striped">
        <tbody id="lignesTable">
          ${resL}
        </tbody>
      </table>
    </div>
  `;
  document.querySelectorAll('#lignesTable tr p').forEach(tr => {
    tr.addEventListener('click', () => {
      consulterTest(tr.dataset.id,tr.dataset.name);
    });
  });
}
   document.getElementById('btnLogout').addEventListener('click', () => {
    currentUser = null;
    renderLandingPage();
  });
  if(currentUser.role==="admin"){
    [...document.getElementsByClassName('btn btn-danger me-2 btnSuppL')].forEach(tr => {
    tr.addEventListener('click', async() => {
      const ok = confirm("Voulez-vous vraiment archiver cet élément ?");

      if (!ok) return;
      console.log("supppr");
      await window.api.archiveLigne(tr.dataset.id);
      await renderHome()
      
      
    });
  });
  document.getElementById("btnAddL").addEventListener("click",async()=>{
    appDiv.innerHTML = `<form>
  <div class="form-group">
    <label for="exampleFormControlFile1">donner le nom de ce ligne</label>
    <input type="text" class="form-control-file" id="exampleFormControlFile1">
      <button type="button" class="btn btn-primary mb-2 sub2">Submit</button>
  </div></form>`
  document.getElementsByClassName("btn btn-primary mb-2 sub2")[0].addEventListener("click",async()=>{
    await window.api.AjouterLigne(document.getElementById("exampleFormControlFile1").value);
    await renderHome(); }
  );

  });
  

  [...document.getElementsByClassName('btn btn-warning me-2 btnModL')].forEach(tr => {
    tr.addEventListener('click', async() => {
      console.log("en cours de modification");
      appDiv.innerHTML = `<form>
  <div class="form-group">
    <label for="exampleFormControlFile1">Modifier le nom de ce ligne</label>
    <input type="text" class="form-control-file" id="exampleFormInp">
      <button type="button" class="btn btn-primary mb-2" id="btn">Submit</button>
  </div></form>`
      document.getElementById("exampleFormInp").value = tr.dataset.name;
      document.getElementById("btn").addEventListener("click",async()=>{
        await window.api.ModifierLigne(document.getElementById("exampleFormInp").value,tr.dataset.id);
        console.log("Modifié");
        await renderHome();
      })
      
      });
      document.getElementById("btnU").addEventListener("click",renderUsers);
      document.getElementById("btnA").addEventListener("click",renderArch);
     async function renderArch() {
      console.log(arrT);
  appDiv.innerHTML = `
    <button class="btn btn-secondary mb-3" id="ret">⬅ Retour</button>
    <h2>Listes Archivées</h2>
    <div id="arch-content"></div>
  `;
      document.getElementById("ret").addEventListener("click",renderHome);
  const container = document.getElementById("arch-content");
  const lignes = await window.api.getAllLigneArch();

  
container.innerHTML+=`<h3>liste des lignes archivées</h3>`
if (!lignes.length) {
    container.innerHTML = `<p>Aucune ligne archivée.</p>`;
    return;
  }
  // For each archived ligne
  for (const ligne of lignes) {
    container.innerHTML += `
      <div class="card mt-3">
        <div class="card-body">
          <h3 class="text-primary" style="cursor:pointer"
          data-ligne-id='${ligne.id}' data-ligne-nom='${ligne.nom}'>
            Ligne : ${ligne.nom} 
          </h3>
          
       
        </div>
        
      </div>
    `;
    


  }
  container.innerHTML+=`<hr><h3>liste des Tests archivées</h3>`
if (!arrT.length) {
    container.innerHTML = `<p>Aucune test archivée.</p>`;
    return;
  }
  await arrT.forEach(a => {
  container.innerHTML += `
      <div class="card mt-3">
        <div class="card-body">
          <h3 class="text-primary2" style="cursor:pointer"
          data-test-id='${a.testId}' data-test-nom='${a.testNom}' data-ligne-id='${a.ligneId}' data-ligne-nom='${a.ligneNom}'>
            Test : ${a.testNom} de ligne : ${a.ligneNom}
          </h3>
          
        </div>
      </div>
    `;  // Example: access testNom
});
container.innerHTML+=`<hr><h3>liste des PCs archivées</h3>`
await arrP.forEach(ap => {
  container.innerHTML += `
      <div class="card mt-3">
        <div class="card-body">
          <h3 class="text-primary3" style="cursor:pointer"
          data-test-id='${ap.testId}' data-test-nom='${ap.testNom}' data-ligne-id='${ap.ligneId}' data-ligne-nom='${ap.ligneNom}' data-pc-id='${ap.pcId}' data-pc-nom='${ap.pcNom}'>
            <span style="color:${ap.dispo?"green":"red"}">●</span>PC : ${ap.pcNom} de test : ${ap.testNom} de ligne : ${ap.ligneNom}
          </h3>
        
        </div>
      </div>
    `;  // Example: access testNom
});

document.querySelectorAll("h3.text-primary").forEach((h3) => {
  h3.style.cursor = "pointer";
  h3.addEventListener("click", () => {
    const id = Number(h3.dataset.ligneId);
    const nom = h3.dataset.ligneNom;
    showArchivedTests(id, nom);
  });
});
document.querySelectorAll("h3.text-primary2").forEach((h3) => {
  h3.style.cursor = "pointer";
  h3.addEventListener("click", () => {
    const id = Number(h3.dataset.testId);
    const lid = Number(h3.dataset.ligneId);
    const tnom = h3.dataset.testNom;
    const lnom = h3.dataset.ligneNom;
    showArchivedPCs(lid,id,tnom,lnom);
  });
});



}
    
;

  // ============================
  // 🔵 Charger les tests archivés d’une ligne
  // ============================
 async function showArchivedTests(ligneId, ligneNom) {
  appDiv.innerHTML = (`Liste des tests pour ${ligneNom}`)
  appDiv.innerHTML+=`<button class="btn btn-secondary mb-3" id="retT">⬅ Retour</button>`


  const tests = await window.api.getAllTestArch(ligneId);

  if (!tests.length) {
    app.innerHTML = `<p>Aucun test archivé.</p>`;
    return;
  }

  
  for (const test of tests) {
    app.innerHTML += `
      <div class="border-start ps-3 mt-2">
        <h5 style="cursor:pointer" class="text-primary"
             data-ligne='${ligneId}' data-test='${test.id}' data-nom='${test.nom}'>
          Test : ${test.nom} <button class="btn btn-danger me-2 btnSuppL1" data-ligne='${ligneId}' data-test='${test.id}' data-nom='${test.nom}'>Supprimer</button>
        </h5>
        
      </div>
    `;
    document.getElementById("retT").addEventListener("click",renderArch);
  }
  


}
``

  // ============================
  // 🔵 Charger les PCs archivés d’un test
  // ============================
  async function showArchivedPCs(ligneId, testId, testNom,ligneNom) {
    appDiv.innerHTML=`<button class="btn btn-secondary mb-3 retP">⬅ Retour</button><br>`;
  appDiv.innerHTML += (`Liste des pcs pour ${testNom}`)

  const pcs = await window.api.getAllPCArch(ligneId, testId);

  if (!pcs.length) {
    appDiv.innerHTML += `<p>Aucun PC archivé.</p>`;
    return;
  }



  for (const pc of pcs) {
    appDiv.innerHTML += `
      <div class="ms-3">
        <p>PC : 
        ${pc.nom}
          <span style="color:${pc.dispo?"green":"red"}">●</span>
        </p>
      </div>
    `;
  }
  
  document.querySelector(".retP").addEventListener("click", async() => {
    console.log(1);
    await showArchivedTests(ligneId, ligneNom);
});

}


         async function renderUsers(){
        const users = await window.api.listeUsers();

     appDiv.innerHTML = `
    <button class="btn btn-secondary mt-3" id="backBtn">Retour</button>
        <h3>Liste des utilisateurs</h3>

        <table class="table table-bordered">
            <thead>
                <tr>
                    <th>Nom</th>
                    <th>Role</th>
                    <th>Changer role</th>
                </tr>
            </thead>
            <tbody id="usersBody"></tbody>
        </table>

        
    `;

    const tbody = document.getElementById("usersBody");

    tbody.innerHTML = users.map(u => `
        <tr>
            <td>${u.nom}</td>
            <td>${u.role}</td>
            <td>
            <select class="form-select form-select-sm roleSelect" data-nom="${u.nom}">
                    <option value="user" ${u.role === "user" ? "selected" : ""}>user</option>
                    <option value="admin" ${u.role === "admin" ? "selected" : ""}>admin</option>
                </select></td>
            <td>
                <button class="btn btn-danger btn-sm deleteBtn" data-name="${u.nom}">Supprimer</button>
            </td>
        </tr>
    `).join("");
    document.querySelectorAll(".deleteBtn").forEach(btn => {
    btn.onclick = async () => {
        const nom = btn.dataset.name;
        console.log(nom);
        if (confirm("Supprimer cet utilisateur ?")) {
            const ok1 = await window.api.supprimerUser(nom);
            if(!ok1){console.log("erreur!!!");}
            renderUsers();
        }
    };
});
document.querySelectorAll(".roleSelect").forEach(sel => {
    sel.addEventListener("change", async () => {
        const nom = sel.dataset.nom;
        const role = sel.value;

        try {
            const result = await window.api.changeRole(nom,role);
            console.log("Role mis a jour:", result);
        } catch (err) {
            console.error("Erreur changement role:", err);
        }
    });
});

    document.getElementById("backBtn").addEventListener("click", renderHome);
  }
        
});
      
      
  }
  document.getElementById("srch").addEventListener("click", async() => {
    var res = "";
    const critere = document.getElementById("srchinp").value;
    if(critere.trim()===""){renderHome();}
    let tab = await window.api.ConsulterPC(critere);
    
    
    console.table(tab);

    tab.map((t)=>{
      res+=`<tr style="cursor:pointer;"><td style="color:${t.dispo ? "green" : "red"}">●</td><td>${t.noml}</td><td>${t.nomt}</td><td>${t.nomp}</td></tr>`
    }).join("");
    appDiv.innerHTML = `
    <p>Liste des PCs pour :  ${critere}</p>
    <button class="btn btn-secondary mb-2" id="btnBackT">Retour</button>
  `;
  if(!tab.length){appDiv.innerHTML+=`<p>Aucun pc trouvé!</p>`}
  else{
    appDiv.innerHTML += `
    <div class="container mt-4">
      <table class="table table-bordered table-striped">
      <thead>
      <tr><th></th><th>Ligne</th><th>Test</th><th>PC</th></tr>
      </thead>
        <tbody id="lignesTable">
          ${res}
        </tbody>
      </table>
    </div>`;}
    document.getElementById("btnBackT").addEventListener("click",async()=>{
      await renderHome();
    })
    
  });
  
}

      
async function consulterTest(lid, nom) {

  appDiv.innerHTML = `
    <p>Liste des tests pour ${nom}</p>
    <button class="btn btn-secondary mb-2" id="btnBackT">Retour</button>
  `;

  const tests = await window.api.consulterTests(lid);

  let ajouter = "";
  let resT = "";

  if (currentUser.role === "admin") {

    ajouter = `<button class="btn btn-success me-2" id="btnAddL">Ajouter Test</button>`;

    resT = tests.map(test => `
      <tr style="cursor:pointer;">
        <td>
          <p class="nomTest" data-id="${test.id}" data-lid="${lid}">${test.nom}</p>
          <button class="btn btn-warning me-2 btnModL"
            data-id="${test.id}"
            data-name="${test.nom}">Modifier</button>

          <button class="btn btn-danger me-2 btnSuppL"
            data-id="${test.id}">Archiver</button>
        </td>
      </tr>
    `).join("");

  } else {

    resT = tests.map(test => `
      <tr style="cursor:pointer;"><td><p class="nomTest" data-id="${test.id}" data-lid="${lid}">${test.nom}</p></td></tr>
    `).join("");
  }

  appDiv.innerHTML += `
    <div class="container mt-4">
      ${ajouter}<br>
      <table class="table table-bordered table-striped">
        <tbody id="lignesTable">
          ${resT}
        </tbody>
      </table>
    </div>
  `;

  // 🔙 RETOUR
  document.getElementById("btnBackT").addEventListener("click", async () => {
    await renderHome();
  });


  // ======================
  // 🔴 SUPPRIMER TEST
  // ======================
  document.querySelectorAll(".btnSuppL").forEach(btn => {
    btn.addEventListener("click", async () => {
      const ok = confirm("Voulez-vous vraiment archiver cet élément ?");

      if (!ok) return;
      const id = btn.dataset.id;
      
      await window.api.archiveTest(id, lid);
      let obj = await window.api.getAllTestArch1(lid,id);
      console.log(obj);
      arrT.push(obj);
      localStorage.setItem("arrT", JSON.stringify(arrT));
      console.log(arrT);
      await consulterTest(lid, nom);
    });
  });

  // ======================
  // ✏️ MODIFIER TEST
  // ======================
  document.querySelectorAll(".btnModL").forEach(btn => {
    btn.addEventListener("click", () => {

      const id = btn.dataset.id;
      const oldName = btn.dataset.name;

      appDiv.innerHTML = `
        <input class="form-control mb-2" id="editTest">
        <button class="btn btn-primary" id="saveEdit">Modifier</button>
      `;

      document.getElementById("editTest").value = oldName;

      document.getElementById("saveEdit").addEventListener("click", async () => {
        const newName = document.getElementById("editTest").value.trim();
        if (!newName) return;

        await window.api.ModifierTest(newName, id, lid);
        await consulterTest(lid, nom);
      });
    });
  });


  document.getElementById("btnAddL")?.addEventListener("click", () => {

    appDiv.innerHTML = `
      <input class="form-control mb-2" id="newTest">
      <button class="btn btn-success" id="saveTest">Ajouter</button>
    `;

    document.getElementById("saveTest").addEventListener("click", async () => {
      const testName = document.getElementById("newTest").value.trim();
      if (!testName) return;

      await window.api.AjouterTest(testName, lid);
      console.log(testName);
      await consulterTest(lid, nom);
    });
  });

  const nomsTest = document.getElementsByClassName("nomTest");

[...nomsTest].forEach(p => {
  p.addEventListener("click", (e) => {

    const id = p.dataset.id;
    const lid = p.dataset.lid;

    console.log("Test cliqué :", id, lid);

    // exemple : ouvrir les PCs pour ce test
    consulterPCs(lid, id, p.textContent);
  });
})

}

async function consulterPCs(ligneId, testId, nomTest) {

  appDiv.innerHTML = `
    <p>Liste des PCs pour le test "${nomTest}"</p>
    <button class="btn btn-secondary mb-2" id="btnBackPC">Retour</button>
  `;

  const pcs = await window.api.getAllPCs(ligneId, testId);

  let ajouter = "";
  let resPC = "";

  if (currentUser.role === "admin") {

    ajouter = `<button class="btn btn-success me-2" id="btnAddPC">Ajouter PC</button>`;

    resPC = pcs.map(pc => `
      <tr style="cursor:pointer;">
        <td>
          <span style="color:${pc.dispo ? "green" : "red"}">●</span>${pc.nom}
          <button class="btn btn-warning me-2 btnModPC"
            data-id="${pc.id}"
            data-nom="${pc.nom}"
            data-dispo="${pc.dispo}">Modifier</button>
          <button class="btn btn-danger me-2 btnSuppPC"
            data-id="${pc.id}">Archiver</button>
        </td>
      </tr>
    `).join("");

  } else {

    resPC = pcs.map(pc => `
      <tr style="cursor:pointer;">
        <td>
          <span style="color:${pc.dispo ? "green" : "red"}">●</span> ${pc.nom}
        </td>
      </tr>
    `).join("");
  }

  appDiv.innerHTML += `
    <div class="container mt-4">
      ${ajouter}<br>
      <table class="table table-bordered table-striped">
        <tbody id="pcsTable">
          ${resPC}
        </tbody>
      </table>
    </div>
  `;

  // 🔙 Retour
  document.getElementById("btnBackPC").addEventListener("click", async () => {
    await consulterTest(ligneId, nomTest); // retourne aux tests
  });

  // ======================
  // 🔴 Supprimer PC
  // ======================
  document.querySelectorAll(".btnSuppPC").forEach(btn => {
    btn.addEventListener("click", async () => {
      const ok = confirm("Voulez-vous vraiment archiver cet élément ?");

      if (!ok) return;
      const id = btn.dataset.id;
      await window.api.archivePC(id, ligneId, testId);
      let obj = await window.api.getAllPCArch1(ligneId,testId,id);
      arrP.push(obj);
      localStorage.setItem("arrP", JSON.stringify(arrP));
      await consulterPCs(ligneId, testId, nomTest);
    });
  });

  

  // ======================
  // ✏️ Modifier PC
  // ======================
  document.querySelectorAll(".btnModPC").forEach(btn => {
    btn.addEventListener("click", () => {

      const id = btn.dataset.id;
      const oldNom = btn.dataset.nom;
      const oldDispo = btn.dataset.dispo;

      appDiv.innerHTML = `
        <input class="form-control mb-2" id="editPCNom" placeholder="Nom du PC">
        <div class="mb-2">
          <label class="me-3">Disponibilité :</label>
          <label class="me-2 text-success">
            <input type="radio" name="dispo" value="1" ${oldDispo ? "checked" : ""}> Disponible
          </label>
          <label class="text-danger">
            <input type="radio" name="dispo" value="0" ${!oldDispo ? "checked" : ""}> Non disponible
          </label>
        </div>
        <button class="btn btn-primary" id="saveEditPC">Modifier</button>
      `;

      document.getElementById("editPCNom").value = oldNom;

      document.getElementById("saveEditPC").addEventListener("click", async () => {
        const newNom = document.getElementById("editPCNom").value.trim();
        const newDispo = document.querySelector('input[name="dispo"]:checked').value;
        if (!newNom) return;

        await window.api.ModifierPC(id, newNom, ligneId, testId, newDispo);
        await consulterPCs(ligneId, testId, nomTest);
      });
    });
  });

  // ======================
  // ➕ Ajouter PC
  // ======================
  document.getElementById("btnAddPC")?.addEventListener("click", () => {

    appDiv.innerHTML = `
      <input class="form-control mb-2" id="newPCNom" placeholder="Nom du PC">
      <div class="mb-2">
        <label class="me-3">Disponibilité :</label>
        <label class="me-2 text-success">
          <input type="radio" name="dispo" value="1" checked> Disponible
        </label>
        <label class="text-danger">
          <input type="radio" name="dispo" value="0"> Non disponible
        </label>
      </div>
      <button class="btn btn-success" id="saveNewPC">Ajouter</button>
    `;

    document.getElementById("saveNewPC").addEventListener("click", async () => {
      const nom = document.getElementById("newPCNom").value.trim();
      const dispo = document.querySelector('input[name="dispo"]:checked').value;
      if (!nom) return;
      console.log(nom,ligneId,testId,dispo);
      await window.api.AjouterPC(nom, ligneId, testId, dispo);
      await consulterPCs(ligneId, testId, nomTest);
    });
  });
  

  }





// Start with register page
renderLandingPage();
