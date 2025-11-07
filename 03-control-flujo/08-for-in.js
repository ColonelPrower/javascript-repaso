let user = {
    id:1,
    name:'chanchito feliz',
    age:25,
}

for (const prop in user) {
    console.log(prop,user[prop])
}

let animales = ['Chanchito','Feliz','Dragon','Perrito']

for (const indice in animales) {
    console.log(indice, animales[indice])
}//no recomendable en arrays mejor for of