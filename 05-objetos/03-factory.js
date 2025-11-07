
function crearUsuario(name,email) {
    return {
        id:1,
        email, //es igual a email: email
        name,
        activo: true,
        recuperarClave: function (){
            console.log('recuperando clave')
        },
    }
}

let user1 = crearUsuario('Alex','alex@email.com')
let user2 = crearUsuario('pepe','pepe@email.com')

console.log(user1,user2)