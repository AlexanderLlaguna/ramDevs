/*
  RAM DEVs - JavaScript inicial
  En estas semanas solo agregamos interacciones sencillas del lado del navegador.
*/

document.addEventListener("DOMContentLoaded", () => {
  marcarEnlaceActivo();
  prepararFiltrosDeCursos();
  prepararFormulariosDeDemostracion();
});

function marcarEnlaceActivo() {
  const archivoActual = window.location.pathname.split("/").pop() || "index.html";

  document.querySelectorAll("[data-nav]").forEach((enlace) => {
    if (enlace.getAttribute("href") === archivoActual) {
      enlace.classList.add("active");
      enlace.setAttribute("aria-current", "page");
    }
  });
}

function prepararFiltrosDeCursos() {
  const buscador = document.querySelector("#buscar-curso");
  const categoria = document.querySelector("#filtro-categoria");
  const tarjetas = [...document.querySelectorAll("[data-curso]")];
  const resultado = document.querySelector("#cantidad-resultados");

  if (!buscador || !categoria || tarjetas.length === 0) return;

  const filtrar = () => {
    const texto = buscador.value.toLowerCase().trim();
    const categoriaElegida = categoria.value;
    let visibles = 0;

    tarjetas.forEach((tarjeta) => {
      const coincideTexto = tarjeta.textContent.toLowerCase().includes(texto);
      const coincideCategoria =
        categoriaElegida === "todas" ||
        tarjeta.dataset.categoria === categoriaElegida;

      const mostrar = coincideTexto && coincideCategoria;
      tarjeta.classList.toggle("d-none", !mostrar);
      if (mostrar) visibles++;
    });

    if (resultado) {
      resultado.textContent = `${visibles} curso${visibles === 1 ? "" : "s"} disponible${visibles === 1 ? "" : "s"}`;
    }
  };

  buscador.addEventListener("input", filtrar);
  categoria.addEventListener("change", filtrar);
}

function prepararFormulariosDeDemostracion() {
  document.querySelectorAll("[data-demo-form]").forEach((formulario) => {
    formulario.addEventListener("submit", (evento) => {
      evento.preventDefault();

      const aviso = formulario.querySelector("[data-form-message]");
      if (aviso) {
        aviso.textContent =
          "Formulario de demostración. La conexión con Firebase se realizará en la siguiente etapa.";
        aviso.classList.remove("d-none");
      }
    });
  });
}
