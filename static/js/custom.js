document.addEventListener("DOMContentLoaded", () => { window.onscroll = null; });


document.addEventListener("DOMContentLoaded", function () {
  // Evitar duplicados en hot-reload
  if (document.getElementById("notatis-cv-section")) return;

  // Div de "Organizations" — insertaremos ANTES y con nuestra propia línea
  const orgSection = document.querySelector(".border-top.color-border-secondary");
  if (!orgSection) return;

  // URL del CV (sirve en localhost y en GitHub Pages /repo/)
  const cvHref = new URL("cv.pdf", document.baseURI).href;

  // --- construir bloque con separador al estilo GitHub ---
  const section = document.createElement("div");
  section.id = "notatis-cv-section";
  section.className = "border-top color-border-secondary pt-3 mt-3 clearfix hide-sm hide-md";

  const wrap = document.createElement("div");
  wrap.id = "notatis-cv-wrap";

  const btn = document.createElement("a");
  btn.id = "notatis-cv-btn";
  btn.href = cvHref;
  btn.setAttribute("download", "Tati-CV.pdf");
  // Elegí uno: btn-primary (azul) o btn-success (verde)
  btn.className = "btn btn-success";
  btn.innerHTML = `
    <svg class="octicon" viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
      <path fill="currentColor" fill-rule="evenodd"
        d="M7.47 10.78 3.22 6.53a.75.75 0 0 1 1.06-1.06L7 8.19V1.75a.75.75 0 0 1 1.5 0V8.19l2.72-2.72a.75.75 0 1 1 1.06 1.06l-4.25 4.25a.75.75 0 0 1-1.06 0ZM3.75 13a.75.75 0 0 1 0-1.5h8.5a.75.75 0 0 1 0 1.5h-8.5Z">
      </path>
    </svg>
    Descargar CV
  `;

  wrap.appendChild(btn);
  section.appendChild(wrap);

  // Insertar nuestro bloque ANTES de "Organizations"
  orgSection.parentElement.insertBefore(section, orgSection);
});
