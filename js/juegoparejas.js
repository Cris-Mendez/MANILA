// Selecciona el elemento HTML con el ID "app" y declara variables
const app = document.getElementById('app');
let templateHTML = '';
let ArrayCard = [];
let ArrayFruit = [];
const btn = document.getElementById('btn');
let listFruit = ['🥗', '🍽️', '🍾', '🧀', '🍾', '🍫', '🥗', '🍸', '🍸', '🧀', '🍽️', '🍫'];
let count = 0;

// Genera el HTML de las cartas basado en la lista de frutas
listFruit.forEach((fruit) => (
    templateHTML += `
    <div class="card">
        <div class="sides front"></div>
        <div class="sides back">${fruit}</div>
    </div>
    `
));

// Inserta el HTML generado en el elemento "app"
app.innerHTML = templateHTML;

// Agrega un evento click al elemento "app"
app.addEventListener('click', (e) => {
    let value = e.target.matches('.front');

    if (value && ArrayCard.length <= 2) {
        if (count <= 1) {
            // Obtiene la carta y el emoji de fruta
            let ElementCard = e.target.parentElement;
            let fruit = ElementCard.children[1].textContent;

            // Voltea la carta y almacena la carta y el emoji en arrays
            ElementCard.classList.add('rotate');
            ArrayCard = [...ArrayCard, ElementCard];
            ArrayFruit = [...ArrayFruit, fruit];

            // Verifica si se encontraron dos cartas iguales
            VerificationsCards();
        }
    }
});

// Función para verificar si se encontraron dos cartas iguales
const VerificationsCards = () => {
    if (ArrayCard.length > 1) {
        if (ArrayFruit[0] === ArrayFruit[1]) {
            // Si las frutas son iguales, reinicia los arrays
            ArrayCard = [];
            ArrayFruit = [];
        } else {
            // Si las frutas no son iguales, voltea las cartas de nuevo después de un tiempo
            setTimeout(() => {
                ArrayCard[0].classList.remove('rotate');
                ArrayCard[1].classList.remove('rotate');
                ArrayCard = [];
                ArrayFruit = [];
            }, 800);
        }
    }
}

// Función para reorganizar aleatoriamente las cartas en el tablero
const ramdon = () => {
    for (let index = app.children.length; index >= 0; index--) {
        app.appendChild(app.children[(Math.random() * index) | 0]);
    }
};

// Selecciona todas las cartas en el juego
const cards = document.querySelectorAll('.card');

// Agrega un evento click al botón con el ID "btn"
btn.addEventListener('click', () => {
    // Reorganiza aleatoriamente las cartas en el tablero
    ramdon();

    // Voltea todas las cartas a su posición original (elimina la clase "rotate")
    for (let index of cards) {
        index.

            classList.remove('rotate');
    }
});