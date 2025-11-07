let a = 1;
let b = a;
b++
console.log(a,b);

let c = {};
let d = c;

d.prop=1;
console.log(c,d)// se modifica c 

//primitivos se copian
//referencias - se referencian, obj, arr, y fun
