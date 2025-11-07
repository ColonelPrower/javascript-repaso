//let email = 'coso@emailloco.com'
//let name = 'Cosme'
// let direccion = {
//     calle: 'Falsa',
//     numero: '123'
// }

let user = {
    email: 'coso@emailloco.com',
    name: 'Nicolas',
    direccion:{//objeto
        calle:'Falsa',
        numero:123,
    },
    activo: true,
    recuperarClave: function (){
        console.log('recuperando clave')
        return 0
    }, //funcion anonima
}
console.log(user.email)
console.log(user.recuperarClave())