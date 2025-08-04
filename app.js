//let parrafo = document.querySelector('p');
// parrafo.innerHTML = "escribe un numero entre 1 y 100";
let numeroSecreto = 0;
let numeroIntentos = 0; 
let listaDeSorteo = []; 
let numeroMaximo = 10; // numero maximo a adivinar
console.log(numeroSecreto)



function asignarTextoElemento ( elemento, texto ) { 
    let titulo = document.querySelector(elemento);
titulo.innerHTML = texto;  
titulo.style.color = "violet";
return;}

let boton = document.querySelector('button');
boton.style.color = "violet";

function verificarIntento() { 
    // alert("Hola, has hecho click en el boton");
    let numeroDeUsuario = parseInt
    (document.getElementById( "valorUsuario").value); 

//console.log(numeroDeUsuario);
//console.log(numeroSecreto);
console.log(numeroIntentos);

if (numeroDeUsuario === numeroSecreto) {
    asignarTextoElemento('p', `ACERTASTE!!!!! en
       ${numeroIntentos} ${(numeroIntentos == 1) ? 'intento' : 'intentos' }`);
       document.getElementById("reiniciar").removeAttribute("disabled"); 
}
    else { 
      if ( numeroDeUsuario < numeroSecreto) {
        asignarTextoElemento('p', 'El numero secreto es mayor ');
      }
      else {
        asignarTextoElemento('p', 'El numero secreto es menor');
    }
    limpiarCaja()
    numeroIntentos++;
  } 
return;
  }

function limpiarCaja(){
  let valorCaja = document.querySelector("#valorUsuario");
  valorCaja.value = "";
}

function generarNumeroSecreto () {

let numeroGenerado = Math.floor(Math.random() * numeroMaximo) + 1; // genera un numero entre 1 y 10

console.log(numeroGenerado); // para ver el numero generado en la consola
console.log(listaDeSorteo); // para ver la lista de numeros generados en la consola

if (listaDeSorteo.length == numeroMaximo) {
  asignarTextoElemento('p', 'No hay mas numeros para sortear, reinicia el juego');
}

else{
  if (listaDeSorteo.includes(numeroGenerado)) {
      return generarNumeroSecreto();} // si el numero ya fue generado, volvemos a llamar a la funcion
      else {
      listaDeSorteo.push(numeroGenerado);
      return numeroGenerado;

    
    }
  }
}



  

/*

esto de aca es para optimizar los codigos una forma mas rapida debido q usamos
 function asignarTextoElemento ( elemento, texto ) { 
    let titulo = document.querySelector(elemento);
titulo.innerHTML = texto;  
*/

function datosIniciales() {
  
asignarTextoElemento('h1', 'juego numero secreto!!! ');
asignarTextoElemento('p', `escribe un numero entre 1 y ${numeroMaximo}!!! `);
numeroSecreto = generarNumeroSecreto();
numeroIntentos = 1; // reiniciar el numero de intentos

}



function reiniciarJuego() {
  // limpiamos al caja
limpiarCaja();

//mensaje de intervalo 
 //generar numero secreto
 // reiniciar el numero de intentos 

datosIniciales(); 

// desabilitar el boton de nuevo juego 
document.querySelector("#reiniciar").setAttribute("disabled", "true")
//document.getElementById("reiniciar").setAttribute("disabled ","true"); 

 }

datosIniciales(); // llamamos a la funcion para que se ejecute al inicio
//document.getElementById("reiniciar").disabled = true; // desabilitar el










































// desafios 
/*afíos:
 1. Crear una función que muestre "¡Hola, mundo!" en la consola.
function mostrarHola() {
  console.log("¡Hola, mundo!");
}

mostrarHola();


// 2 Crear una función que reciba un nombre como parámetro y muestre "¡Hola, [nombre]!" en la consola.


function saludar(yali) {
    console.log(`¡Hola, ${yali}!`);
}   
saludar("Yali");




// 3 Crear una función que reciba un número como parámetro y devuelva el doble de ese número.


function calcularDoble(numero) {
  return numero * 2;
}

let resultadoDoble = calcularDoble(5);
console.log(resultadoDoble);


4 Crear una función que reciba tres números como parámetros y devuelva su promedio.
function calcularPromedio(a, b, c) {
  return (a + b + c) / 3;
}

let promedio = calcularPromedio(4, 7, 10);
console.log(promedio);

5 Crear una función que reciba dos números como parámetros y devuelva el mayor de ellos.

function encontrarMayor(a, b) {
  return a > b ? a : b;
}

let numeroMayor = encontrarMayor(15, 9);
console.log(numeroMayor);

6 Crear una función que reciba un número como parámetro y devuelva el resultado de multiplicar ese número por sí mismo.
function cuadrado(numero) {
  return numero * numero;
}

let resultado = cuadrado(2);
console.log(resultado);

*/