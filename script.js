const personas = [];
const MAX_PERSONAS = 6;

function esEmailValido(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function esFechaValida(fecha) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(fecha)) return false;
  const d = new Date(fecha);
  return !isNaN(d.getTime());
}

function agregarPersona() {
  if (personas.length >= MAX_PERSONAS) {
    alert("Ya se han registrado las 6 personas permitidas.");
    return;
  }

  const nombre = prompt("Ingrese el nombre completo:")?.trim();
  if (!nombre) { alert("Nombre obligatorio."); return; }

  const cedulaRaw = prompt("Ingrese la cédula (solo números):")?.trim();
  if (!cedulaRaw || !/^\d+$/.test(cedulaRaw)) { alert("Cédula inválida."); return; }
  const cedula = cedulaRaw;

  const fechaNac = prompt("Ingrese la fecha de nacimiento (AAAA-MM-DD):")?.trim();
  if (!fechaNac || !esFechaValida(fechaNac)) { alert("Fecha inválida."); return; }

  const correo = prompt("Ingrese el correo electrónico:")?.trim();
  if (!correo || !esEmailValido(correo)) { alert("Correo inválido."); return; }

  const ciudadRes = prompt("Ingrese la ciudad de residencia:")?.trim();
  if (!ciudadRes) { alert("Ciudad de residencia obligatoria."); return; }

  const ciudadOri = prompt("Ingrese la ciudad de origen:")?.trim();
  if (!ciudadOri) { alert("Ciudad de origen obligatoria."); return; }

  const canciones = [];
  for (let i = 1; i <= 3; i++) {
    const artista = prompt(`Canción ${i} - Ingrese el artista:`)?.trim();
    if (!artista) { alert("Artista obligatorio."); return; }
    const titulo = prompt(`Canción ${i} - Ingrese el título:`)?.trim();
    if (!titulo) { alert("Título obligatorio."); return; }
    canciones.push({ artista, titulo });
  }

  personas.push({ nombre, cedula, fechaNac, correo, ciudadRes, ciudadOri, canciones });
  alert("Persona registrada con éxito.");
  actualizarVistaResultado("Se registró una persona correctamente.");
}

function mostrarPersona() {
  if (personas.length === 0) {
    alert("No hay personas registradas.");
    return;
  }

  const posicionRaw = prompt(`Ingrese la posición de la persona a mostrar (1 a ${personas.length}):`);
  const posicion = parseInt(posicionRaw, 10);
  if (isNaN(posicion) || posicion < 1 || posicion > personas.length) {
    alert("Posición inválida.");
    return;
  }

  const p = personas[posicion - 1];
  mostrarEnPantalla(p, posicion);
}

function actualizarVistaResultado(mensaje) {
  const cont = document.getElementById("resultado");
  cont.innerHTML = `<p class="empty">${mensaje}</p>`;
}

function mostrarEnPantalla(persona, posicion) {
  const cont = document.getElementById("resultado");
  cont.innerHTML = `
    <h3>Persona #${posicion}: ${escapeHtml(persona.nombre)}</h3>
    <p><strong>Cédula:</strong> ${escapeHtml(persona.cedula)}</p>
    <p><strong>Fecha de nacimiento:</strong> ${escapeHtml(persona.fechaNac)}</p>
    <p><strong>Correo:</strong> ${escapeHtml(persona.correo)}</p>
    <p><strong>Ciudad de residencia:</strong> ${escapeHtml(persona.ciudadRes)}</p>
    <p><strong>Ciudad de origen:</strong> ${escapeHtml(persona.ciudadOri)}</p>
    <h4>Canciones favoritas:</h4>
    <ul>
      ${persona.canciones.map(c => `<li><strong>${escapeHtml(c.artista)}</strong> - ${escapeHtml(c.titulo)}</li>`).join('')}
    </ul>
  `;
}

function escapeHtml(text) {
  if (!text) return "";
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

document.getElementById("btnAgregar").addEventListener("click", agregarPersona);
document.getElementById("btnMostrar").addEventListener("click", mostrarPersona);
