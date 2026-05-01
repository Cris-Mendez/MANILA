// Clave de acceso para consultar las reservas
const CLAVE_DE_ACCESO = "pepe";
let listaReservas = [];

const reservacion = {
    cedula: "",
    nombre: "",
    telefono: "",
    personas: "",
    fecha: "",
    hora: "",
    edad: ""
};

function validarCedula(cedula) {
    const restriccion = /^\d+$/;
    return restriccion.test(cedula) && cedula.length <= 10;
}

function validarNombre(nombre) {
    const regexNombre = /^[a-zA-Z\s]*$/;
    return regexNombre.test(nombre);
}

function validarTelefono(telefono) {
    const regexTelefono = /^\d{10}$/;
    return regexTelefono.test(telefono);
}

function validarFecha(fecha) {
    const fechaActual = new Date();
    const fechaIngresada = new Date(fecha);
    return !isNaN(fechaIngresada) && fechaIngresada >= fechaActual;
}

function validarHora(hora) {
    const horaActual = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    return hora >= horaActual;
}

function adicionar() {

    // Obtén los valores de los campos
    reservacion.cedula = document.getElementById("cedula").value;
    reservacion.nombre = document.getElementById("nombre").value;
    reservacion.telefono = document.getElementById("telefono").value;
    reservacion.personas = document.getElementById("personas").value;
    reservacion.fecha = document.getElementById("fecha").value;
    reservacion.hora = document.getElementById("hora").value;
    reservacion.edad = document.getElementById("edad").value;

    if (!validarCedula(reservacion.cedula)) {
        alert("La cédula debe contener hasta 10 dígitos numéricos.");
        return;
    }

    if (!validarNombre(reservacion.nombre)) {
        alert("El nombre no puede contener caracteres numéricos.");
        return;
    }

    if (!validarTelefono(reservacion.telefono)) {
        alert("El teléfono debe contener exactamente 10 dígitos numéricos.");
        return;
    }

    if (!validarFecha(reservacion.fecha)) {
        alert("La fecha debe ser la actual o una fecha futura.");
        return;
    }

    if (!validarHora(reservacion.hora)) {
        alert("La hora debe ser mayor o igual a la hora actual.");
        return;
    }

    // Agrega la reserva al arreglo listaReservas
    listaReservas.push({ ...reservacion });

    alert("Registro exitoso");
    console.log(listaReservas);

    // Limpia los campos después de agregar la reserva
    limpiarCampos();
}

function limpiarCampos() {
    const campos = ["cedula", "nombre", "telefono", "personas", "fecha", "hora"];

    campos.forEach((campo) => {
        document.getElementById(campo).value = "";
    });

    reservacion.cedula = "";
    reservacion.nombre = "";
    reservacion.telefono = "";
    reservacion.personas = "";
    reservacion.fecha = "";
    reservacion.hora = "";
}

function Mostrar() {
    const contraseña = document.getElementById("clave").value;
    if (contraseña === CLAVE_DE_ACCESO) {
        document.getElementById("formulario").style.display = "none";
        const table = document.querySelector(".tabla-reservas");

        // Limpia la tabla antes de mostrar los datos
        table.innerHTML = "";

        // Crea una fila para encabezados de columna
        const headerRow = document.createElement("tr");

        const encabezados = ["Cédula", "Nombre", "Teléfono", "Personas", "Fecha", "Hora", "Edad"];

        // Crea celdas de encabezado para cada columna
        encabezados.forEach((encabezado) => {
            const th = document.createElement("th");
            th.textContent = encabezado;
            headerRow.appendChild(th);
        });

        // Agrega la fila de encabezados a la tabla
        table.appendChild(headerRow);

        // Recorre los datos y agrega cada dato a su columna correspondiente
        for (const reserva of listaReservas) {
            const newRow = document.createElement("tr");

            const columnas = ["cedula", "nombre", "telefono", "personas", "fecha", "hora", "edad"];

            columnas.forEach((columna) => {
                const td = document.createElement("td");
                td.textContent = reserva[columna];
                newRow.appendChild(td);
            });

            // Agrega la fila de datos a la tabla
            table.appendChild(newRow);
        }
    } else {
        alert("Contraseña incorrecta");
    }
}

function buscarReservaPorFecha() {
    // Obtén la fecha ingresada por el usuario
    const fechaBuscada = document.getElementById("fechaBusqueda").value;

    // Obtén la tabla
    const table = document.querySelector(".tabla-reservas");

    // Obtén todas las filas de la tabla (excepto la primera fila que contiene los encabezados)
    const filas = table.querySelectorAll("tr:not(:first-child)");

    // Recorre todas las filas y muestra solo las que coincidan con la fecha buscada
    for (const fila of filas) {
        const fechaCelda = fila.querySelector("td:nth-child(5)").textContent; // La columna de la fecha es la quinta (índice 4)

        if (fechaCelda === fechaBuscada) {
            fila.style.display = ""; // Muestra la fila si la fecha coincide
        } else {
            fila.style.display = "none"; // Oculta la fila si la fecha no coincide
        }
    }
}
function promedio() {
    let suma = 0;
    let proEdad = 0;

    const table = document.querySelector(".tabla-reservas");
    const filas = table.querySelectorAll("tr:not(:first-child)");
    for (const fila of filas) {
        const EdadCelda = fila.querySelector("td:nth-child(7)").textContent;
        if (EdadCelda <= 1) {
            suma = EdadCelda + EdadCelda
        }
    }
}