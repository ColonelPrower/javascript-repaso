function saludar() {
    console.log("hola mundo")
}

saludar()

function suma(a) {
    console.log(arguments)//regresa los parametros que esta recibiendo la funcion
    return a+2
}

console.log(suma(10))