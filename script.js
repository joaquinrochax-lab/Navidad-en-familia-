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

    <button onclick="continuar()">CONTINUAR</button>
  `;
}

function continuar() {
  const nombre = document.getElementById("persona").value;

  app.innerHTML = `
    <h1>🎁 ¡Hola, ${nombre}! 🎁</h1>

    <p>Gracias por celebrar esta Navidad con nosotros.</p>

    <p>Prepárate para vivir una noche llena de sorpresas, regalos y mucha magia. ✨🎄</p>

    <button onclick="location.reload()">VOLVER AL INICIO</button>
  `;
}
Actualizar script
