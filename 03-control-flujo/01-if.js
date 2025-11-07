let condicion = false //solo por demo

if (condicion)
    expresion //si solo es una linea

//Or

if (condicion){

}

let edad = 15;
if (edad > 17) {
    console.log('permitir')
}
else if (edad > 13){
    console.log('acompañado de sus padres')
}
else{//en funciones probablemente es mejor omitir los else
    console.log('prohibir')
}