const prompt = require("prompt-sync")({ sigint: true });

// This is an array that holds all tasks as objects.
let tacheList = [];
// will increment whenever user entre a tasks.
let tacheID = 0;

start();

// This is the point where program will start.
function start() {
  do {
    let tacheNumber;
    // Show the menu to the user & check if the input is not a number or less than 0 or greather than 7.
    tacheNumber = ChoisirUneOption(menu());

    ChoisirUneOperationAFaire(tacheNumber);

    //console.log("tacheNumber", tacheNumber);
    // If the isExist == true the program will exist.
    isExist = quitter(tacheNumber);
  } while (!isExist);
}

//  This function checks if the user entred a character in that case we will ask him again to entre a number
// or if he entred a number greater than 7 or less than 0.
function ChoisirUneOption(tacheNumber) {
  // if the user entre not a number, in that case we will ask him again to entre a number
  // or if he entred a number greater than 7 or less than 0.
  if (isNaN(tacheNumber) == true) {
    console.log("S'il te plait entre a nomber\n ");
    tacheNumber = +prompt("Choisissez une option : ");
  } else if (tacheNumber > 7) {
    console.log("S'il te plait entre inferieur a ", tacheNumber, "\n");
    tacheNumber = +prompt("Choisissez une option : ");
  } else if (tacheNumber < 0) {
    console.log("S'il te plait entre superieur a ", tacheNumber, "\n");
    tacheNumber = +prompt("Choisissez une option : ");
  }
  return tacheNumber;
}

// This function responsibles for showing the menu to the user.
function menu() {
  let menuInfo =
    " === To-Do List === \n 1. Afficher les tâches\n 2. Ajouter une tâche \n 3. Rechercher une tâche\n 4. Modifier une tâche \n 5. Supprimer une tâche\n 6. Marquer une tâche comme terminée\n 7. Afficher tâches terminées / en attente\n 0. Quitter";
  console.log(menuInfo);
  return +prompt("Choisissez une option : ");
}

// ---> This function does the accordinly operation choosen by the user neither:
// - afficher les taches
// - ajouter une tache
// - recherche une tache
// - modifier une tache
// - supprimer une tache
// - changer statut une tache
// - afficher les taches par Statut
function ChoisirUneOperationAFaire(tacheNumber) {
  // - Afficher les taches
  if (tacheNumber == 1) afficherLesTaches();
  // - Ajouter une tache
  if (tacheNumber == 2) ajouterUneTache();
  // - Recherche une tache
  if (tacheNumber == 3) rechercheUneTache();
  // - Modifier une tache
  if (tacheNumber == 4) modifierUneTache();
  // - Supprimer une tache
  if (tacheNumber == 5) supprimerUneTache();
  // - Changer statut une tache
  if (tacheNumber == 6) changerStatutUneTache();
  // - Afficher les taches par Statut
  if (tacheNumber == 7) afficherLestachesParStatut();
}

// Functions which are responsible for allowing user deal with his tasks.
function afficherLesTaches() {
  console.log("<----------- Vous taches ----------->");
  for (let index = 0; index < tacheList.length; index++) {
    let tache = tacheList[index];
    //console.log(`${tache.id} : ${tache}`);
    console.log(tache.id, "-> ", tache);
  }
  console.log("<---------------------------------->");
}

function ajouterUneTache() {
  let tacheObjet;
  description = prompt("Entrez la description de la tâche : ");
  titre = prompt("Entrez la titre de la tâche : ");
  // increment the task id.
  tacheID++;
  // fill out the object.
  tacheObjet = {
    id: tacheID,
    description: description,
    titre: titre,
    isDone: "en attente",
  };
  // add the current object to the list .
  tacheList.push(tacheObjet);
  console.log("<----- Tâche ajoutée avec succès ! ----->");
}
function rechercheUneTache() {
  console.log("Rechercher a votre tache par titre");
  titre = prompt("Entrez la titre de la tâche : ");
  for (let index = 0; index < tacheList.length; index++) {
    let tache = tacheList[index];
    if (tache.titre == titre) {
      console.log("votre tache est : ", tache);
      return;
    }
  }
  console.log("N'est aucun tache a ce titre !");
}

function modifierUneTache() {
  console.log("Modifier description de la tâche");
  id = +prompt("Entrez le ID de la tâche : ");
  for (let index = 0; index < tacheList.length; index++) {
    let tache = tacheList[index];
    if (tache.id == id) {
      let newDescription = prompt(
        "Entrez nouveau discription pour la tâche : ",
        tache
      );
      tache = tache.description = newDescription;
      console.log(
        "Votre tache a été change avec succée, ---> nouvelle taches est :",
        tache
      );
      return;
    }
  }
  console.log("N'est aucun tache a ce ID !");
}
function supprimerUneTache() {
  console.log("Supprimer une tache");
  id = +prompt("Entrez le ID de la tâche : ");
  for (let index = 0; index < tacheList.length; index++) {
    if (tacheList[index].id == id) {
      //delete tacheList[index];
      tacheList.splice(index, 1);
      console.log("Votre tache a été supprimé avec succée");
      return;
    }
  }
  console.log("N'est aucun tache a ce ID !");
}
function changerStatutUneTache() {
  console.log("Change le status de tache ");
  id = +prompt("Entrez le ID de la tâche : ");
  for (let index = 0; index < tacheList.length; index++) {
    let tache = tacheList[index];
    if (tache.id == id) {
      let newStatus = prompt(
        "Entrez nouveau status pour votre tâche (terminées) ou (en attente) : "
      );
      tache.isDone = newStatus;

      console.log(
        "Votre tache a été changé avec succée, --> la nouvelle taches est :",
        tache
      );
      return;
    }
  }
  console.log("N'est aucun tache a ce ID !");
}
function afficherLestachesParStatut() {
  console.log("Afficher les taches  par status :");
  statut = prompt("Entrez le status de la tâche : ");
  console.log("<----------- Vous taches ----------->");
  for (let index = 0; index < tacheList.length; index++) {
    let tache = tacheList[index];
    if (tache.isDone == statut) {
      console.log(tache.id, " -> ", tache);
    }
    console.log("<---------------------------------->\n");
  }
  console.log("N'est aucun tache a ce Statut !\n");
}

function quitter(nomber) {
  return nomber == 0 ? true : false;
}

