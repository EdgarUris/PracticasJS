function prepareSongs(arr){
//si entregan un arreglo vacio o con solo un elemento no hace falta hacer todo lo demas
if(arr.length === 0 || arr.length === 1){
return arr;
}

//el nuevo arreglo para la salida
let salida = [];

//buscar elementos que no se repiten e ir poniendolos en el nuevo arreglo
//si un elemento del arreglo original no esta en el arreglo de salida se agrega
for(let e of arr){
if(!salida.includes(e)){
salida.push(e);
}
}

//ordenamiento del arreglo de salida, utilicé selection sort
//lo elegi porque la lista no será tan grande, funciona bien en arreglos pequeños y lo conozco muy bien

const n = salida.length;

//este for recorre cada indice, a mi me gusta verlo como que limita una sección ordenada
for(let i = 0; i < n; i++){
//se asume que el indice minimo es el primero
let indiceMin = i;
//se recorre el resto de arreglo delante de i, porque i delimita la sección ordenada y en esa
//seccion ya no hay que revisar porque se va ir agregando el menor al final siempre
for(let j = i + 1; j < n; j++){
//este for tambien va buscando el menor de los indices del arreglo, si lo encuentra lo asigna como
//el indice menor
if(salida[j] < salida[indiceMin]){
indiceMin = j;
}
}
//este if se encarga de hacer el intercambio solo si el indice menor cambió despues del ciclo
if(indiceMin !== i){
[salida[i], salida[indiceMin]] = [salida[indiceMin], salida[i]];
}
}
return salida;
}

//copien esto si tambien quieren probarlo
const songs1 = [3, 1, 2, 3, 4, 2, 5];
const playlist1 = prepareSongs(songs1);
console.log("playlist 1: ", playlist1);

const songs2 = [6, 5, 5, 5, 5];
const playlist2 = prepareSongs(songs2);
console.log("playlist 2: ", playlist2);

const songs3 = [];
const playlist3 = prepareSongs(songs3);
console.log("playlist 3: ", playlist3);