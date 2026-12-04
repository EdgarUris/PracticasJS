function moveSnake(arr = [], direction) {
    //con los textos del arreglo original haré una matriz
    //ya que los textos son todos del mismo tamaño no debería haber problema
    let mat = [];

    //cada caracter de la linea se separa individualmente y se juntan en un array
    for(let linea of arr){
        let valoresLinea = linea.split("");
        //se agrega a la matriz
        mat.push(valoresLinea);
    }

    let x;
    let y;

    for(let i = 0; i < mat.length; i++){
        //buscar el arreglo que contenga la O que representa la cabeza de la serpiente
        if(mat[i].includes("O")){
            y = i; //la altura de la O será en la fila donde se encontró 
            x = mat[i].indexOf("O"); //su posicion en x será su indice 
            break;
        }
    }

    //se asume que siempre estará asi que no manejo esas excepciones

    //estas variables las copio
    let xAvance = x;
    let yAvance = y;

    //evaluar como afectará a la posición dependiendo de la letra
    switch(direction){
        case "L":
            xAvance--;
            if(xAvance < 0){ //si la x es menor que 0, estaria fuera del arreglo 
                return "crash";
            }   
            break;
        case "R":
            xAvance++;
            //aqui uso la fila actual porque sigue en la misma fila de antes
            if(xAvance >= mat[y].length){ //si llega al tamaño del arreglo, queda fuera
                return "crash";
            }
            break;
        case "U":
            yAvance--;
            //aqui ya uso la otra y porque no es el mismo arreglo
            if(yAvance < 0){
                return "crash";
            }
            break;
        case "D":
            yAvance++;
            if(yAvance >= mat.length){
                return "crash";
            }
            break;
    }

    //si se encuentra una "o", se choca con su cuerpo
    if(mat[yAvance][xAvance] === "o") return "crash";

    //si se encuentra con una "M", es un raton que se come :c
    if(mat[yAvance][xAvance] === "M") return "eat";

    //si no es ninguna de esas, avanza sin problemas
    else return "none";
}


const board = [
  '·····',
  '·····',
  '·OM··',
  '·o···',
  '·o···'
]

console.log(moveSnake(board, "U"));
console.log(moveSnake(board, "D"));
console.log(moveSnake(board, "L"));
console.log(moveSnake(board, "R"));