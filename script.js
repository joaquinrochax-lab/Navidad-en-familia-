const app = document.getElementById("app");

const personas = [
  "Joaquín",
  "Mamá",
  "Papá",
  "Abuelita",
  "Abuelito"
];

function pantallaNombres() {
  app.innerHTML = `
    <h1>🎄 ¿Quién eres? 🎄</h1>
    <p>Selecciona tu nombre</p>

    <select id="persona">
      ${personas.map(p => `<option>${p}</option>`).join("")}
    </select>

    <br><br>

    <button onclick="mensaje()">CONTINUAR</button>
  `;
}

function mensaje() {
  const nombre = document.getElementById("persona").value;

  app.innerHTML = `
    <h1>💌</h1>

    <h2>Hola, ${nombre}</h2>

    <p>
    Gracias por estar aquí esta Navidad.
    Antes de abrir los regalos queremos recordar
    que el mejor regalo siempre será pasar tiempo juntos.
    ❤️🎄
    </p>

    <button onclick="juego('${nombre}')">
      SIGUIENTE
    </button>
  `;
}

function juego(nombre) {
  app.innerHTML = `
    <h1>🎁 Hora del juego 🎁</h1>

    <h2>⚠️ NO PRESIONES EL BOTÓN HASTA QUE TE LO DIGAN ⚠️</h2>

    <button onclick="mision('${nombre}')">
      REVELAR MI MISIÓN
    </button>
  `;
}

function mision(nombre){

let texto="";

switch(nombre){

case "Joaquín":
texto="👏 Aplaude cada vez que alguien se levante.";
break;

case "Mamá":
texto="🤭 Pregunta tres veces quién quiere repetir comida.";
break;

case "Papá":
texto="😂 Haz un brindis inesperado.";
break;

case "Abuelita":
texto="❤️ Abraza a alguien sin decir por qué.";
break;

default:
texto="🎄 Sonríe cada vez que alguien diga 'Feliz Navidad'.";
}

app.innerHTML=`
<h1>🕵️ Misión Secreta</h1>

<h2>${nombre}</h2>

<p>${texto}</p>

<h3>🤫 ¡No le digas a nadie!</h3>
`;
}

document.getElementById("empezar").onclick = pantallaNombres;
