//Exo 1
const fruits = ["pomme", "banane", "cerise", "mangue"];
    console.log(fruits[0]);
    console.log(fruits[fruits.length -1]);
fruits.push("fraise");
console.log(fruits);
fruits.unshift("citron");
console.log(fruits);

//Exo
fruits.pop(); 
console.log(fruits);
// console.log(fruits.pop(), fruits);
// console.log(fruits)
// console.log(fruits.shift());
// let fruitsSuprime = fruits.pop();
// console.log(fruitsSuprime, fruits)
// fruits.push("orange", "clementine");
// console.log(fruits)

//Exo 4
console.log(fruits.indexOf("cerise"))
console.log(fruits.indexOf("pomme"))
console.log(fruits.includes("banane"))

//Exo 5
const numbers = [10, 40, 32, 7, 36];
let somme = numbers[0] + numbers[1] + numbers[2]+ numbers[3]+ numbers[4];
console.log(somme);
let moyenne = somme / numbers.length;
console.log(moyenne);

//Exo 6
const jourDeLaSemaine = ["lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi", "dimanche"];
let cinqJours = jourDeLaSemaine.slice(0, 5);
console.log(cinqJours);

let jourferie = jourDeLaSemaine.indexOf("mercredi");
jourDeLaSemaine.splice(jourferie, 1, "mercredi ferie");
console.log(jourDeLaSemaine);

//Exo 8
const prenoms =["marva", "lorene", "dodge", "sterge", "maman"];
let prenomPresent = "maman";
    if(prenoms.includes(prenomPresent)) {
        console.log(prenoms.indexOf(prenomPresent))
    }else {
        console.log("prenom introuvable");
    }

//Exo 9 
const courses = ["pain", "lait", "oeufs", "beurre", "fromage"]; 
console.log(courses.push("cafe"), courses);
let deleteElement = courses.indexOf("lait");
console.log(courses.splice(deleteElement, 1), courses);

//Exo 10 
const temperatureDay = [30, 27, 40, 80, 12, 7, 1];
let maxTemperature = temperatureDay[0];
let minTemperature = temperatureDay[0];
for(let i = 1; i < temperatureDay.length; i++ ){
    if(temperatureDay[i] > maxTemperature){
        maxTemperature = temperatureDay[i];
    } if(temperatureDay[i] < minTemperature){
        minTemperature = temperatureDay[i];
    }
}
console.log(maxTemperature);
console.log(minTemperature);

//Exo 11
const loterieNumbers = [14, 7, 32, 5, 18, 42, 9];
loterieNumbers.sort((a, b) => a -b);
console.log(loterieNumbers);

loterieNumbers.sort(function(a, b) {
    a - b
})
console.log(loterieNumbers)

//Exo 12
const musicalPlaylist = ["hello", "miserables", "mirors"];
console.log(musicalPlaylist.push("quand je partirai", "scarface", "tous les memes"), musicalPlaylist);
console.log(musicalPlaylist.splice(1, 1));
let deleteFirst = musicalPlaylist.shift();
console.log(musicalPlaylist.push(deleteFirst), musicalPlaylist);

//Exo 13
const note = [17, 9, 12, 7, 15];
let moyenneSuperieure = note.filter(note => note >= 10);
console.log(moyenneSuperieure)

//Exo 14
const surnameChildren1 = ["alice", "bob"];
const surnameChildren2 = ["claire", "david"];
const allChildren = [...surnameChildren1, ...surnameChildren2];
console.log(allChildren);

//Exo 15
const numberDoublons = [1, 2, 3, 4, 1, 5];
const sansDoublons = [...new Set(numberDoublons)];
console.log(sansDoublons);

//Exo 16
const sieges = [];
for (let i = 1; i <= 120; i++) {
    sieges.push(i);
}
const selectionSieges = sieges.slice(49, 60);
console.log(selectionSieges); 

//Exo 17
const nameStudents = ["Zara", "Alice", "Marc", "Eva", "Bob"];
const ordreAlphabetique = [...nameStudents].sort();
console.log(ordreAlphabetique);
const ordreInverse = [...nameStudents].sort().reverse();
console.log(ordreInverse);