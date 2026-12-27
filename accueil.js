// ILISI Wallet - page d'accueil

let client = {
  nom: "Saida",
  solde: 0
};

let operations = [];   // tableau de toutes les opérations
let filtre = "tout";

let select_devise = document.querySelector("#devise");
let select_type = document.querySelector("#type-operation");
let input_montant = document.querySelector("#montant");
let input_libelle = document.querySelector("#libelle");
let message_operation = document.querySelector("#message-operation");
let input_destinataire = document.querySelector("#destinataire");
let input_virement = document.querySelector("#montant-virement");
let etat_virement = document.querySelector("#etat-virement");
let select_tri = document.querySelector("#tri");
let liste = document.querySelector("#historique");

// Nom du client dans la page
document.querySelector("#titulaire").textContent = client.nom;
document.querySelector(".avatar").textContent = "SA";
document.querySelector(".carte-solde .cb-bas span").textContent = client.nom;


// Afficher le solde et les totaux
function afficherSolde() {
  let devise = select_devise.value;
  let solde = client.solde;

  if (devise == "EUR") {
    solde = client.solde / 10.8;
  } else if (devise == "USD") {
    solde = client.solde / 9.2;
  }

  document.querySelector("#solde").textContent = solde.toFixed(2);
  document.querySelector("#devise-affichee").textContent = devise;
}

function afficherResume() {
  let depots = 0;
  let retraits = 0;

  for (let i = 0; i < operations.length; i++) {
    if (operations[i].type == "depot") {
      depots = depots + operations[i].montant;
    } else {
      retraits = retraits + operations[i].montant;
    }
  }

  document.querySelector("#total-depots").textContent = depots.toFixed(2);
  document.querySelector("#total-retraits").textContent = retraits.toFixed(2);
  document.querySelector("#nb-operations").textContent = operations.length;
}

select_devise.addEventListener("change", afficherSolde);


// Historique 
function afficherHistorique() {
  // copie du tableau, pour le trier sans changer l'original
  let copie = operations.slice();

  if (select_tri.value == "montant") {
    copie.sort(function (a, b) { return b.montant - a.montant; });
  } else {
    copie.reverse();// les plus récentes en premier
  }

  liste.innerHTML = "";
  let total = 0;

  for (let i = 0; i < copie.length; i++) {
    let op = copie[i];

    if (filtre == "tout" || filtre == op.type) {
      let li = document.createElement("li");
      let nom = document.createElement("span");
      let montant = document.createElement("span");

      nom.textContent = op.libelle;
      montant.className = op.type;

      if (op.type == "depot") {
        montant.textContent = "+ " + op.montant.toFixed(2) + " MAD";
        total = total + op.montant;
      } else {
        montant.textContent = "- " + op.montant.toFixed(2) + " MAD";
        total = total - op.montant;
      }

      li.appendChild(nom);
      li.appendChild(montant);
      liste.appendChild(li);
    }
  }

  if (liste.innerHTML == "") {
    liste.innerHTML = '<li class="vide">Aucune opération pour le moment.</li>';
  }

  document.querySelector("#total").textContent = total.toFixed(2);
}

// Ajouter une opération puis mettre la page à jour
function ajouterOperation(type, montant, libelle) {
  if (type == "depot") {
    client.solde = client.solde + montant;
  } else {
    client.solde = client.solde - montant;
  }

  operations.push({ type: type, montant: montant, libelle: libelle });

  afficherSolde();
  afficherResume();
  afficherHistorique();
}
//  Dépôt et retrait 
document.querySelector("#btn-valider").addEventListener("click", validerOperation);

function validerOperation(event) {
  event.preventDefault();   // empêche la page de se recharger

  let type = select_type.value;
  let montant = Number(input_montant.value);
  let libelle = input_libelle.value;

  if (libelle == "") {
    libelle = type;
  }

  if (montant <= 0) {
    message_operation.textContent = "Montant invalide";
  } else if (type == "retrait" && montant > client.solde) {
    message_operation.textContent = "Solde insuffisant";
  } else {
    message_operation.textContent = "";
    ajouterOperation(type, montant, libelle);
    input_montant.value = "";
    input_libelle.value = "";
  }
}


// Virement 
document.querySelector("#btn-virement").addEventListener("click", envoyerArgent);

function envoyerArgent(event) {
  event.preventDefault();

  let destinataire = input_destinataire.value;
  let montant = Number(input_virement.value);

  if (!destinataire.includes("@")) {
    etat_virement.textContent = "E-mail du destinataire invalide";
  } else if (montant <= 0) {
    etat_virement.textContent = "Montant invalide";
  } else if (montant > client.solde) {
    etat_virement.textContent = "Solde insuffisant";
  } else {
    ajouterOperation("retrait", montant, "Virement à " + destinataire);
    etat_virement.textContent = "Virement envoyé";
    input_destinataire.value = "";
    input_virement.value = "";
  }
}


// Filtres et tri 
let btn_tout = document.querySelector("#filtre-tout");
let btn_depots = document.querySelector("#filtre-depots");
let btn_retraits = document.querySelector("#filtre-retraits");

btn_tout.addEventListener("click", function () { changerFiltre("tout", btn_tout); });
btn_depots.addEventListener("click", function () { changerFiltre("depot", btn_depots); });
btn_retraits.addEventListener("click", function () { changerFiltre("retrait", btn_retraits); });

function changerFiltre(type, bouton) {
  filtre = type;
  btn_tout.classList.remove("actif");
  btn_depots.classList.remove("actif");
  btn_retraits.classList.remove("actif");
  bouton.classList.add("actif");
  afficherHistorique();
}

select_tri.addEventListener("change", afficherHistorique);


//Déconnexion 
document.querySelector("#btn-deconnexion").addEventListener("click", deconnecter);

function deconnecter() {
  window.location.href = "index.html";
}


// Premier affichage
afficherSolde();
afficherResume();
afficherHistorique();
