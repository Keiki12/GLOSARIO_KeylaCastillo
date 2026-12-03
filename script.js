const formulario = document.querySelector("#formulario");
const confirmacion = document.querySelector("#confirmacion");

formulario.addEventListener("submit", function (evento) {
  evento.preventDefault();

  const nombre = document.querySelector("#nombre").value;
  const email = document.querySelector("#email").value;

  confirmacion.textContent =
    `¡Gracias, ${nombre}! Tu mensaje está listo; trataremos de responderte a ${email} lo antes posible.`;

  formulario.reset();
}); 