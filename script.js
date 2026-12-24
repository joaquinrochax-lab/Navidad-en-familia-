const app = document.getElementById("app");

const personas = [
  "Ñaña Moca",
  "Darwin Ramirez",
  "Cristi",
  "Nando",
  "Leito",
  "Marcelo",
  "Moquita Natalia",
  "Tete",
  "Susana",
  "Esteban",
  "Orlando",
  "Santi",
  "Lolita",
  "Stephy",
  "Alex",
  "Mili",
  "Jorge",
  "Bryan",
  "Edwin",
  "Erika",
  "Chalo",
  "Nao",
  "Gladys",
  "Felipe",
  "Joaquín"
];

document.getElementById("empezar").addEventListener("click", mostrarPersonas);

function mostrarPersonas() {
  app.innerHTML = `
    <h1>🎄 ¿Quién eres? 🎄</h1>

    <p>Selecciona tu nombre:</p>

    <select id="persona">
      ${personas.map(nombre => `<option>${nombre}</option>`).join("")}
    </select>

    <br><br>

    <button onclick="saludar()">CONTINUAR</button>
  `;
}

function saludar() {
  const nombre = document.getElementById("persona").value;

  app.innerHTML = `
    <h1>🎁 ¡Feliz Navidad, ${nombre}! 🎁</h1>

    <p>Gracias por ser parte de esta celebración.</p>

    <p>❄️ ¡Que tengas una Navidad llena de alegría! ❄️</p>

    <button onclick="location.reload()">VOLVER AL INICIO</button>
  `;
}
