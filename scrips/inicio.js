let puntaje= 100;

function obtenerNumeroRandom(minimo, maximo) {
    return Math.random() * (maximo - minimo) + minimo;
}

function mostrarPuntaje() {
    alert("Tenes "+ puntaje + " puntos");
}

function verificarSiSonIguales(numeroElegido, numeroDePersonaje) {
    numeroDePersonaje =  Math.round(numeroDePersonaje);
    if (numeroElegido===numeroDePersonaje.toString()) {
        alert("Felicidades acertaste!");
        puntaje = puntaje + 10;
    } else {
        alert("Lo siento, no son iguales");
        puntaje = puntaje - 10;
    }
}

let nombre;
do {
    nombre = prompt("¿Me podrias dar tu nombre?");
    console.log(nombre);
} while (nombre === null || nombre.trim() === "");

alert("Un gusto "+nombre);

alert("Ahora te propongo un juego...");

alert("Se trata de un juego de adivinanzas en el que vas ganando puntaje (o perdiendo)");

alert("Primero quiero que elijas el nombre del personaje que quieres que baraje");

const personajes = [
    "Harry Potter", // 1-10
    "Gandalf", // 1-100
    "Merlin", // 0-1
    "Ron Weasley" // siempre
];

let personajesAelegir = "";
// 0) Harry Potter \n 1) Gandalf \n
for (let i=0; i < personajes.length; i++) {
    personajesAelegir = personajesAelegir + Number(i+1) + ") " + personajes[i] + "\n";
}

do {
    let numeroPersonaje;
    do {
        numeroPersonaje = prompt("Elige a tu personaje: \n" + personajesAelegir);
    } while (numeroPersonaje>4 || numeroPersonaje<1)

    if (numeroPersonaje === undefined) {
        alert("ELEGI BIEN");
    } else {
        alert("Elegiste a "+personajes[numeroPersonaje-1]);
    }

    mostrarPuntaje();
    switch (numeroPersonaje) {
        case "1": {
            let numeroElegido = prompt(personajes[numeroPersonaje-1]+" te ha elegido un numero entre el 1 y el 10, ¿Cual crees que es?");
            let numeroDePersonaje = obtenerNumeroRandom(1, 10);
            verificarSiSonIguales(numeroElegido, numeroDePersonaje);
            break;
        }
        case "2": {
            let numeroElegido = prompt(personajes[numeroPersonaje-1]+" te ha elegido un numero entre el 1 y el 100, ¿Cual crees que es?");
            let numeroDePersonaje = obtenerNumeroRandom(1, 100);
            verificarSiSonIguales(numeroElegido, numeroDePersonaje);
            break;
        }
        case "3": {
            let numeroElegido = prompt(personajes[numeroPersonaje-1]+" te ha elegido un numero entre el 0 y el 1, ¿Cual crees que es?");
            let numeroDePersonaje = obtenerNumeroRandom(0, 1);
            verificarSiSonIguales(numeroElegido, numeroDePersonaje);
            break;
        }
        case "4": {
            let numeroElegido = prompt(personajes[numeroPersonaje-1]+" te ha elegido un numero entre el 1 y el infinito, ¿Cual crees que es?");
            alert("Felicidades acertaste!");
            puntaje = puntaje + 10;
            break;
        }
    }
} while (puntaje!==0);
