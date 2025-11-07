const punto ={
    x:10,
    y:15,
    dibujar(){
        console.log('dibujando');
    }
};
//delete punto.dibujar;

if('dibujar' in punto)
punto.dibujar();

console.log(Object.keys(punto))
console.log('listar props metodos')

//listar metodo 1
for(let llave of Object.keys(punto)){
    console.log(llave,punto[llave])
}
//listar metodo 2
for (let entry of Object.entries(punto)){
    console.log(entry);
}
//listar metodo 3
for (let llave in punto){
    console.log(llave,punto[llave])
}