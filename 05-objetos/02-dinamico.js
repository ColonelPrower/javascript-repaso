const user = {
    id:1,
}

user.name = 'Alex'
user.guardar = function (){
    console.log('Guardando',user.name)
}

user.guardar()
//const no deja cambiar el valor, pero si podemos agregar
//propiedades si es un objeto

const user1 = Object.freeze({})//solo asi ya no puede agregar propiedades
const user2 = Object.seal({})//solo se pueden cambiar los valores de las propiedades
