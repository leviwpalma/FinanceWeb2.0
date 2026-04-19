// ===============================
// FinanceWeb 
// ===============================

// Arreglo donde guardo todos los movimientos
let movimientos = JSON.parse(localStorage.getItem("movimientos")) || [];


// ===============================
// AGREGAR INGRESO
// ===============================
function agregarIngreso() {

    let desc = document.getElementById("descripcion").value;
    let monto = parseFloat(document.getElementById("monto").value);

    // Validación básica
    if (desc === "" || isNaN(monto) || monto <= 0) {
        alert("Ingrese datos válidos");
        return;
    }

    // Agrego el movimiento al arreglo
    movimientos.push({
        tipo: "Ingreso",
        descripcion: desc,
        monto: monto
    });

    guardarDatos();
    mostrarDatos();
    limpiarCampos();
}


// ===============================
// AGREGAR GASTO
// ===============================
function agregarGasto() {

    let desc = document.getElementById("descripcion").value;
    let monto = parseFloat(document.getElementById("monto").value);

    if (desc === "" || isNaN(monto) || monto <= 0) {
        alert("Ingrese datos válidos");
        return;
    }

    movimientos.push({
        tipo: "Gasto",
        descripcion: desc,
        monto: monto
    });

    guardarDatos();
    mostrarDatos();
    limpiarCampos();
}


// ===============================
// GUARDAR DATOS EN LOCALSTORAGE
// ===============================
function guardarDatos() {
    localStorage.setItem("movimientos", JSON.stringify(movimientos));
}


// ===============================
// MOSTRAR DATOS EN PANTALLA
// ===============================
function mostrarDatos() {

    let lista = document.getElementById("lista");
    lista.innerHTML = ""; // limpio la lista

    let ingresos = 0;
    let gastos = 0;

    // Recorro todos los movimientos
    movimientos.forEach(mov => {

        let li = document.createElement("li");

        li.textContent = `${mov.descripcion} - $${mov.monto} (${mov.tipo})`;

        // Diferencio por color
        if (mov.tipo === "Ingreso") {
            li.style.color = "lightgreen";
            ingresos += mov.monto;
        } else {
            li.style.color = "salmon";
            gastos += mov.monto;
        }

        lista.appendChild(li);
    });

    // Calculo el balance
    let balance = ingresos - gastos;

    document.getElementById("balance").textContent = balance;
}


// ===============================
// LIMPIAR CAMPOS
// ===============================
function limpiarCampos() {
    document.getElementById("descripcion").value = "";
    document.getElementById("monto").value = "";
}
function reiniciarDatos() {
    localStorage.clear();
    movimientos = [];
    mostrarDatos();
}

// ===============================
// CARGA INICIAL
// ===============================
mostrarDatos();