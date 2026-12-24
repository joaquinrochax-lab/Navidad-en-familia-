const app = document.getElementById("app");
const boton = document.getElementById("empezar");

boton.addEventListener("click", () => {
  app.innerHTML = `
    <h1>🎄 ¡Funciona! 🎄</h1>
    <p>Si estás viendo este mensaje, el botón funciona correctamente.</p>
  `;
});
