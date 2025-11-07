function Punto(x,y){
    this.x = x
    this.y = y
    this.dibujar = function(){
        console.log('Dibujando...')
    }
}

const Point = new Function('x','y',`
this.x = x;
this.y = x;
this.dibujar = function(){console.log('Dibujando...');}
`) //this is a MUST NOT es una webada xd

const p = new Point(1,2)
const p2 = new Punto(1,2)
console.log(p2)
console.log(p)

let punto = {z:7}
Punto.call(punto,1,2); //extender un objeto
//Punto.apply(punto,[1,2]) Same pero mas feo

console.log(punto)