// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.

let Amigos = []; 
console.log(Amigos);

const inputAmigo = document.getElementById("amigo"); 
const agregarLista = document.getElementById("listaAmigos"); 
const Resultado = document.getElementById("resultado");

function agregarAmigo(){
    let amigo = inputAmigo.value;
    console.log(amigo);

    agregarLista.innerHTML += `<li>${inputAmigo.value}</li>`;

    if (amigo === ""){
        alert("Eso no es un nombre. Por favor, digita un nombre Real.");
        return;
    } 

    Amigos.push(inputAmigo.value);
    limpiarCaja();
}

function limpiarCaja(){
    let valorCaja = inputAmigo;
    valorCaja.value = "";
}

function sortearAmigo(){
    if (Amigos.length === 0){
        alert("Primero debes agregar algun Amigo.");
        return;
    }

    let eleccionRandom = Math.floor(Math.random() * Amigos.length);
    console.log(eleccionRandom);

    let amigoSecreto = Amigos[eleccionRandom];
    Resultado.innerHTML = `<li>Tu amigo secreto es <strong>${amigoSecreto}</strong> ¡FELICIDADES! </li>`;
};


