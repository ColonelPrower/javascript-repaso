//Personaje de TV
let nombre = "Tanjiro"
let anime = "Demon Slayer"
let edad = 16

let personaje={
    nombre:"Tanjiro", //par llave-valor
    anime:"Demon Slayer",
    edad:16,
} //objeto literal
console.log(personaje)
console.log(personaje.nombre)// regresa Tanjiro
console.log(personaje['anime'])// igual que la notacion anterior pero puede usarse para obtener una propiedad desde una variable
//como cuando no se especifica explicitamente cual es la propiedad que se quiera cambiar. 
personaje.edad=13
personaje['edad']=16

delete personaje.anime
console.log(personaje)