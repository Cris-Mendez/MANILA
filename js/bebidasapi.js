// ================================
// CONFIGURACIÓN
// ================================
const apiUrlBase = 'https://www.thecocktaildb.com/api/json/v1/1';
const resultadosSection = document.getElementById("resultados");
const loader = document.getElementById("loader");

// ================================
// FUNCIONES GENERALES
// ================================

// Mostrar Loader
function mostrarLoader() {
    loader.style.display = "block";
}

// Ocultar Loader
function ocultarLoader() {
    loader.style.display = "none";
}

// Mostrar mensaje elegante
function mostrarMensaje(texto) {
    resultadosSection.innerHTML = `
        <div class="mensaje">${texto}</div>
    `;
}

// Llamar a la API
async function llamarAPI(endpoint) {
    try {
        mostrarLoader();
        const respuesta = await fetch(endpoint);

        if (!respuesta.ok) {
            throw new Error("Error en la API: " + respuesta.status);
        }

        const data = await respuesta.json();
        return data.drinks || null;

    } catch (error) {
        console.error("Error:", error);
        mostrarMensaje("Hubo un problema al obtener los datos.");
        return null;
    } finally {
        ocultarLoader();
    }
}

// ================================
// RENDERIZAR BEBIDAS
// ================================
function mostrarBebidas(bebidas, mostrarIngredientes = false) {
    resultadosSection.innerHTML = ""; // Limpiar resultados

    if (!bebidas) {
        mostrarMensaje("No se encontraron resultados.");
        return;
    }

    bebidas.forEach(bebida => {
        const div = document.createElement("div");
        div.classList.add("bebida");

        div.innerHTML = `
            <h3>${bebida.strDrink}</h3>
            <img src="${bebida.strDrinkThumb}" alt="${bebida.strDrink}">
            ${mostrarIngredientes ? `<p><strong>Ingredientes:</strong> ${obtenerIngredientes(bebida)}</p>` : ""}
        `;

        resultadosSection.appendChild(div);
    });
}

// Extraer ingredientes reales (hasta 15)
function obtenerIngredientes(bebida) {
    return Array.from({ length: 15 }, (_, i) => bebida[`strIngredient${i + 1}`])
        .filter(i => i) // quitar nulls
        .join(", ");
}

// ================================
// FUNCIONES DE BÚSQUEDA
// ================================

async function filtrarPorNombre() {
    const nombre = document.getElementById("buscarNombre").value.trim();
    if (!nombre) return alert("Ingrese un nombre.");

    const bebidas = await llamarAPI(`${apiUrlBase}/search.php?s=${nombre}`);
    mostrarBebidas(bebidas, true);
}

async function filtrarPorIngrediente() {
    const ingrediente = document.getElementById("buscarIngrediente").value.trim();
    if (!ingrediente) return alert("Ingrese un ingrediente.");

    const bebidas = await llamarAPI(`${apiUrlBase}/filter.php?i=${ingrediente}`);
    mostrarBebidas(bebidas, false);
}

async function filtrarPorTipo() {
    const tipo = document.getElementById("filtrarTipo").value;
    const bebidas = await llamarAPI(`${apiUrlBase}/filter.php?a=${tipo}`);
    mostrarBebidas(bebidas);
}

async function filtrarPorCategoria() {
    const categoria = document.getElementById("filtrarCategoria").value;
    const bebidas = await llamarAPI(`${apiUrlBase}/filter.php?c=${categoria}`);
    mostrarBebidas(bebidas);
}
