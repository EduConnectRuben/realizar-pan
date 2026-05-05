// Variables globales para almacenar el estado del sándwich
let ingredientes = {
    pan: "",
    huevo: ""
};

// Función principal que desencadena el algoritmo
function iniciarPreparacion() {
    // 1. Capturar Inputs
    ingredientes.pan = document.getElementById("pan").value;
    ingredientes.huevo = document.getElementById("huevo").value;

    // Pasar al siguiente paso
    cambiarPantalla("paso-1", "paso-2");
    tostarPan();
}

// Proceso de Tueste
function tostarPan() {
    const statusText = document.getElementById("tostado-status");
    statusText.innerText = `Tostando ${ingredientes.pan} a nivel medio...`;

    // Simulamos 3 segundos de tueste
    setTimeout(() => {
        cambiarPantalla("paso-2", "paso-3");
        cocinarHuevo();
    }, 3000);
}

// Proceso de Cocción
function cocinarHuevo() {
    const statusText = document.getElementById("cocina-status");
    statusText.innerText = `Cocinando huevo estilo: ${ingredientes.huevo}...`;

    // Simulamos 3 segundos de cocción
    setTimeout(() => {
        cambiarPantalla("paso-3", "paso-4");
        ensamblarSandwich();
    }, 3000);
}

// Proceso de Ensamblaje
function ensamblarSandwich() {
    // Simulamos 2 segundos de ensamblaje
    setTimeout(() => {
        mostrarResultado();
    }, 2000);
}

// Output / Resultado Final
function mostrarResultado() {
    // Inyectar datos en el ticket
    document.getElementById("res-pan").innerText = ingredientes.pan;
    document.getElementById("res-huevo").innerText = ingredientes.huevo;

    cambiarPantalla("paso-4", "paso-5");
}

// Función auxiliar para navegar entre pantallas
function cambiarPantalla(pantallaActualId, pantallaNuevaId) {
    document.getElementById(pantallaActualId).classList.remove("active");
    document.getElementById(pantallaNuevaId).classList.add("active");
}

// Reiniciar el flujo completo
function reiniciarApp() {
    ingredientes = { pan: "", huevo: "" };
    document.getElementById("pan").selectedIndex = 0;
    document.getElementById("huevo").selectedIndex = 0;
    cambiarPantalla("paso-5", "paso-1");
}