//Exo 1
for (let i = 1; i <= 20; i++) {
    console.log(i);
}

for (let i = 0; i <= 20; i+=2) {
    console.log(i);
}

// Exo 3
const fruits = [ "orange", "pomme", "citron", "raisin", "clementine"];
for(const fruit of fruits){
    console.log(fruit.toUpperCase());
}

const clothes = ["pantalon", "jupe", "robe", "veste"]; 
for(const clothe of clothes){
    console.log(clothe);
}

//Exo 4
const studentEvaluation = [17, 7, 10, 13, 9];
const moyenne = 10;
let moyenneSuperieur = moyenne >= 10; 
studentEvaluation.forEach(note => {
    if(note >= moyenne) {
    console.log(`${note} superieur à la moyenne`);
    }
    else{
        console.log(`${note} inferieur à la moyenne`);
    }
});

//Exo 5
const tentativeConnexion = ["azerty", "pass", "secret123", "js241"]; 
const correctMotDePasse = "pass";
let startComputeur = 0; 
while(startComputeur < tentativeConnexion.length){

if(tentativeConnexion[startComputeur] === correctMotDePasse){
    console.log("mot de passe correct");
    break;
}else{
    console.log("mot de passe incorrect");
}
 startComputeur++
}


//Exo 6
for(let i = 0; i <= 10; i++){
    console.log(`7 x ${i} = ${7 * i}`);
}

//Exo 7 
const arrayNumbers = [46, 57, 18, 20, -62, 36];
for( let i = 0; i < arrayNumbers.length; i++){
    if(arrayNumbers[i] % 3 === 0){
        continue
    }
    console.log(arrayNumbers[i]);
    if(arrayNumbers[i] < 0){
        break
    }
    console.log(arrayNumbers[i]);
}

//Exo 8
for(let i = 10; i >= 0; i--){
    console.log(i);
}
console.log("decollage")

//Exo 9
let montant = 83;
const valeurs = [50, 20, 10, 5, 2, 1];
for( const valeur of valeurs){
    let moneyValeur = Math.floor(montant/valeur);
    if(moneyValeur > 0){
        console.log(` ${moneyValeur} x ${valeur}`)
}
}
valeurs.forEach(element =>{
    let billetsPieces = Math.floor(montant/element);
    if(billetsPieces > 0){
        console.log(`${billetsPieces} x ${element}`);
    }
})

//Exo 10
for(let i = 1; i <= 5; i++){
    let star = "";
    for(let a = 1; a <= i; a++){
        star+= "*";
    }
    console.log(star);
}

