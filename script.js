const app = document.getElementById("app");

document.getElementById("empezar").addEventListener("click", function () {
  app.innerHTML = `
    <h1>🎄 ¡Hola! 🎄</h1>
    <p>¡El botón funciona perfectamente!</p>
    <p>Bienvenido a la aventura de Navidad 2026.</p>
    <button onclick="continuar()">CONTINUAR</button>
  `;
});

function continuar() {
  app.innerHTML = `
    <h1>🎁 ¡Genial!</h1>
    <p>Si estás viendo este mensaje, JavaScript está funcionando.</p>
    <p>Ahora ya podemos empezar a crear el juego de Navidad.</p>
  `;
}
