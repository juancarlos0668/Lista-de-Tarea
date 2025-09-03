// Cargar tareas guardadas al inicio
window.onload = function () {
  const tareasGuardadas = JSON.parse(localStorage.getItem("tareas")) || [];
  tareasGuardadas.forEach(tarea => mostrarTarea(tarea));
};

function agregarTarea() {
  const input = document.getElementById("tareaInput");
  const fechaInput = document.getElementById("fechaEntrega");
  const texto = input.value.trim();
  const fechaEntrega = fechaInput.value;

  if (texto === "") {
    alert("Por favor, escribe una tarea.");
    return;
  }

  const tarea = {
    texto,
    recibida: new Date().toLocaleDateString(),
    entrega: fechaEntrega,
    completada: false
  };

  guardarTarea(tarea);
  mostrarTarea(tarea);

  input.value = "";
  fechaInput.value = "";
}

function mostrarTarea(tarea) {
  const lista = document.getElementById("listaTareas");
  const li = document.createElement("li");

  const contenido = document.createElement("div");
  contenido.innerHTML = `
    <strong>${tarea.texto}</strong>
    <div class="fecha">📥 Recibida: ${tarea.recibida}</div>
    ${tarea.entrega ? `<div class="fecha">📅 Entregar: ${tarea.entrega}</div>` : ''}
  `;

  if (tarea.completada) {
    li.classList.add("completada");
  }

  li.appendChild(contenido);

  // Botón eliminar
  const btnEliminar = document.createElement("button");
  btnEliminar.textContent = "✖";
  btnEliminar.onclick = function () {
    lista.removeChild(li);
    eliminarTarea(tarea);
  };

  // Al hacer clic marca como completada
  li.addEventListener("click", function () {
    li.classList.toggle("completada");
    tarea.completada = !tarea.completada;
    actualizarTarea(tarea);
  });

  li.appendChild(btnEliminar);
  lista.appendChild(li);
}

function guardarTarea(tarea) {
  const tareas = JSON.parse(localStorage.getItem("tareas")) || [];
  tareas.push(tarea);
  localStorage.setItem("tareas", JSON.stringify(tareas));
}

function eliminarTarea(tareaEliminar) {
  let tareas = JSON.parse(localStorage.getItem("tareas")) || [];
  tareas = tareas.filter(t => t.texto !== tareaEliminar.texto || t.recibida !== tareaEliminar.recibida);
  localStorage.setItem("tareas", JSON.stringify(tareas));
}

function actualizarTarea(tareaActualizada) {
  let tareas = JSON.parse(localStorage.getItem("tareas")) || [];
  tareas = tareas.map(t => {
    if (t.texto === tareaActualizada.texto && t.recibida === tareaActualizada.recibida) {
      return tareaActualizada;
    }
    return t;
  });
  localStorage.setItem("tareas", JSON.stringify(tareas));
}
// Registrar service worker
if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("sw.js")
    .then(() => console.log("✅ Service Worker registrado"))
    .catch(err => console.log("❌ Error al registrar Service Worker", err));
}
