// short circuit, lo siguiente evalua el objeto que opera el operador logico

console.log([]||{})//evalua el primer objeto
console.log([]&&{})//evalua el ultimo objeto

/**
 * Valores que evaluan en falso (falsy)
 * false
 * 0
 * ''
 * null
 * undefined
 * NaN
 */

let nombre = ''
let username = nombre || 'anonimo'

console.log(username)

function fn1() {
    console.log('funcion1')
    return false
}
function fn2() {
    console.log('funcion2')
    return true
}

let x = fn1() && fn2()
console.log(x)