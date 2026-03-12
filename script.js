function afficherFormulaire(){

let form = document.getElementById("formulaire");

if(form.style.display === "none"){
form.style.display = "block";
}else{
form.style.display = "none";
}

}

function envoyerMessage(){

let nom = document.getElementById("nom").value;

document.getElementById("confirmation").innerHTML =
nom + " , Man Frais vous reçoit 5/5 avec l'ekip";

}