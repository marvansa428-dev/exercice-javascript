//Exo 1
let a = 15;
let b = 4;
let somme = a + b;
let difference = a - b;
let quotient = a / b;
let produit = a*b;
let reste = a % b;
console.log(somme);
console.log(difference);

//Exo 2
let heure = 10;
    if (heure >= 6 && heure <= 11) {
        console.log ("bonjour")
    }else if (heure >= 12 && heure <= 17){
        console.log("bon apres-midi")
    }else if (heure >= 18 && heure <= 21) {
        console.log("bonsoir")
    }else { 
        console.log("bonne nuit");
    }

// Exo 3
let temperature = 20;  
    if (temperature > 30){
        console.log("chaud")
    }else if (temperature < 10) {
        console.log("froid")
    }else{
        console.log("Tempéré");
    }
 
//Exo 4    
let age = 20;
    if (age < 18) {
        console.log("mineur")
    }else {
        console.log("majeur");
    }  
    
//Exo 6
let note = 16;
    if (note < 10) {
        console.log ("Insuffisant")
    }else if (note >= 10 && note <= 11) {
        console.log("Passable")
    }else if (note >= 12 && note <= 13) {
        console.log("Assez bien")
    }else if (note >= 14 && note <= 15) { 
        console.log("bien")
    }else if (note >= 16 && note <= 17) { 
        console.log("très bien")
    }else { 
        console.log("Excellent"); 
    }

//Exo 7
let heuresGarees = 10;
let montantAPayer = Math.min(heuresGarees * 2, 15);
console.log(`le montant à payer est de ${montantAPayer}`);

//Exo 8
let montant = 60;
    if (montant < 50) {
        console.log(prixFinal = montant)
    }else if (montant >= 50 && montant <= 99) {
        let remise = montant * 0.05;
        console.log(montant - remise)
    }else if (montant >= 100 && montant <= 199) {
         let remise = montant * 0.1;
        console.log(montant - remise)
    }else {
        let remise = montant * 0.15;
        console.log(montant - remise);
    }

    // Exo 9 
    let nameDay = 5;
    switch(nameDay){
        case 1:
            console.log("lundi");
            break;
            case 2:
            console.log("mardi");
            break;
            case 3:
            console.log("mercredi");
            break;
            case 4:
            console.log("jeudi");
            break;
            case 5:
            console.log("vendredi");
            break;
            case 6:
            console.log("samedi");
            break;
            case 7:
            console.log("dimanche");
            break;
            default:
                console.log( "invalide day");
    }

//Exo 10
let ageSpectateur = 70;
let typeSpectateur = "etudiant";
    if(ageSpectateur < 12) {
        console.log(`tarif -> 5€`)
    } else if (ageSpectateur > 65) {
        console.log(`tarif -> 6€`)
    }else if (typeSpectateur === "etudiant") {
        console.log(`tarif -> 7€`)
    }else {
        console.log(`tarif -> 10€`);
    }

//Exo 11
function bisextille(annee){
return(annee % 4 === 0 && annee % 100 !== 0 && annee % 400 !== 0);
} 
console.log(bisextille(2025));

//Exo 12
let articlePrcice = 100;
let montantInsere = 250;
let monnaieRendue = montantInsere - articlePrcice;
    if(montantInsere >= articlePrcice) {
        console.log(`la monnai à rendre est de ${monnaieRendue}`)
    }

//Exo 13
let poids = 49;
let taille = 196;
let imc = taille / poids;
    if(imc < 18.5) {
        console.log("insufissance ponderale")
    }else if (imc > 18.5 && imc <= 24.9) {
        console.log("normal")
    }else if (imc >= 25 && imc <= 29.9) {
        console.log("surpoids")
    }else {
        console.log("obesité");
    }

//Exo 14
let livraison = 2.99;
let articlePrix = 23;
let distance = 9;
let frais = articlePrcice > 30 ? 0 : livraison;
    if(distance > 10) {
        livraison +=1
    }
      console.log(livraison);

//Exo 15
let score = 6000;
let rang;
    if(score >= 0 && score <= 999) {
        console.log("bronze")
    } else if(score >= 1000 && score <= 4999) {
        console.log("argent")
    } else if(score >= 5000 && score <= 9999) {
        console.log("or")
    } else if(score >= 10000 && score <= 4999) {
        console.log("platine")
    } else {
        console.log("diamant");
    }