
function mostrar(opcion) {
    switch (opcion) {
        case 1:
            console.log("Ejercicio 1");
            ejercicio1();
            break;

        case 2:
            console.log("Imprimir centenas");
            imprimirCentenas();
            break;

        case 3:
            console.log("Imprimir centenas regresivo");
            imprimirCentenasRegresivo();
            break;
        case 4:
            console.log("Mostrar mensaje 1");
            MostrarMensaje1();
            break;
        case 5:
            console.log("Mostrar mensaje 2");
            MostrarMensaje2();
            break;

        case 6:
            console.log("Mostrar mensaje 3");
            MostrarMensaje3();
            break;

        case 7:
            console.log("Mostrar mensaje 4");
            MostrarMensaje4();
            break;

        case 8:
            console.log("Imprimir tabla del 3");
            ImprimirTabla3();
            break;
        case 9:
            console.log("Imprimir pares");
            imprimirPares();
            break;
        case 10:
            console.log("Imprimir lista");
            imprimirLista();
            break;

        case 11:
            console.log("Imprimir lista piramide");
            ImprimirListaPiramide();
            break;

        case 12:
            console.log("Imprimir lista piramide invertida");
            ImprimirListaPiramideInvertida();
            break;
        default:
            console.log("Opcion no valida");
            break;
    }
}


function ejercicio1() {

    for (let i = 1; i <= 5; i++) {
        console.log(i);
    }
}

function imprimirCentenas() {
    for (let i = 1200; i < 2400; i += 100) {
        console.log(i);
    }
}

function imprimirCentenasRegresivo() {
    for (let i = 1700; i >= 800; i -= 100) {
        console.log(i);
    }
}


function MostrarMensaje1() {
    for (let i = 5; i < 8; i++) {

        console.log(i);
    }
}

function MostrarMensaje2() {
    for (let i = 10; i >= 8; i--) {
        console.log(i);
    }
}

function MostrarMensaje3() {
    for (let i = 0; i < 3; i++) {
        console.log(i);
    }
}

function MostrarMensaje4() {
    for (let i = 8; i > 5; i--) {
        console.log(i);
    }
}

function ImprimirTabla3() {
    for (let i = 1; i <= 10; i++) {
        console.log(("3x" + i + "=" + (3 * i)));
    }
}

function imprimirPares() {
    for (let i = 2; i <= 20; i += 2) {
        console.log(i);
    }
}

function imprimirLista() {
    for (let i = 1; i <= 10; i++) {
        console.log("A" + (i * 10));
        for (let j = 1; j <= 10; j++) {
            console.log("A" + (i * 10) + "-" + j);
        }
    }
}

function ImprimirListaPiramide() {
    for (let i = 1; i <= 9; i++) {
        let fila = "";
        for (let j = 1; j <= i; j++) {
            fila += i + " ";
        }
        console.log(fila);
    }
}

function ImprimirListaPiramideInvertida() {
    for (let i = 9; i >= 1; i--) {
        let fila = "";
        for (let j = 1; j <= i; j++) {
            fila += i + " ";
        }
        console.log(fila);
    }
}