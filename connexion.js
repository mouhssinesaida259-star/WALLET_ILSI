// ILISI Wallet - page de connexion


/*let input_email=document.querySelector("#email"); 
let input_mdp=document.querySelector("#mdp"); 
let btn_connexion=document.querySelector("#btn-connexion"); 


let client={
  email: "zakaria@ilsi.ma",
  mdp:"123456"
} 


btn_connexion.addEventListener("click",callback); 
function callback(){
  let email=input_email.value;
  let mdp =input_mdp.value;
  if(email==client.email && mdp==client.mdp){
    
    window.location.href="accueil.html";
  }
  else{
   
    let errormsg=document.createElement("p"); 
      errormsg.textContent="email or password incorrect"; 
let papa=document.querySelector("#message-erreur"); 
    papa.appendChild(errormsg);
  }
}*/


let input_email = document.querySelector("#email");
let input_mdp = document.querySelector("#mdp");
let btn_connexion = document.querySelector("#btn-connexion");
let btn_afficher = document.querySelector("#btn-afficher-mdp");
let lien_oubli = document.querySelector("#lien-oubli");
let lien_inscription = document.querySelector("#lien-inscription");
let message = document.querySelector("#message-erreur");

let client = {
  email: "mouhssinesaida259@gmail.com",
  mdp: "123456"
};

//  Se connecter 
btn_connexion.addEventListener("click", connecter);
function connecter() {
  let email = input_email.value;
  let mdp = input_mdp.value;

  if (email == client.email && mdp == client.mdp) {
    window.location.href = "accueil.html";
  } else {
    message.textContent = "email or password incorrect";
  }
}


// Afficher le mot de passe
btn_afficher.addEventListener("click", afficherMdp);
function afficherMdp() {
  if (input_mdp.type == "password") {
    input_mdp.type = "text";
    btn_afficher.textContent = "Masquer";
  } else {
    input_mdp.type = "password";
    btn_afficher.textContent = "Afficher";
  }
}

//  Créer un compte 
lien_inscription.addEventListener("click", creerCompte);
function creerCompte() {
  let email = prompt("Votre adresse e-mail :");
  let mdp = prompt("Choisissez un mot de passe (6 caractères minimum) :");

  if (email == null || mdp == null || email == "" || mdp.length < 6) {
    message.textContent = "Compte non créé : vérifiez les informations";
  } else {
    client.email = email;
    client.mdp = mdp;
    message.textContent = "Compte créé, connectez-vous";
  }
}

// Mot de passe oublié 
lien_oubli.addEventListener("click", motDePasseOublie);
function motDePasseOublie() {
  let email = prompt("Votre adresse e-mail :");

  if (email != client.email) {
    message.textContent = "Aucun compte avec cet e-mail";
    return;
  }

  let nouveau = prompt("Nouveau mot de passe (6 caractères minimum) :");

  if (nouveau == null || nouveau.length < 6) {
    message.textContent = "Mot de passe trop court";
  } else {
    client.mdp = nouveau;
    message.textContent = "Mot de passe modifié";
  }
}

