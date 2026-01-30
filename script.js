// ================= MENU HAMBURGUESA =================
function toggleMenu() {
  const menu = document.getElementById("menu");
  menu.style.display = menu.style.display === "flex" ? "none" : "flex";
}

// ================= LOGIN / PERFIL =================
function mostrarLoginModal() {
  limpiarInputs();

  document.getElementById("btnLogin").style.display = "block"; // MOSTRAR
  ocultarAccionesPerfil();                                   // OCULTAR

  document.getElementById("loginModal").style.display = "flex";
}



function abrirPerfil() {
  const usuario = obtenerUsuario();
  if (!usuario) return;

  document.getElementById("nombreInput").value = usuario.nombre;
  document.getElementById("correoInput").value = usuario.correo;
  document.getElementById("fechaInput").value = usuario.fecha;

  document.getElementById("btnLogin").style.display = "none"; // OCULTAR
  mostrarAccionesPerfil();                                   // MOSTRAR

  document.getElementById("loginModal").style.display = "flex";
}


// guardar sesión o actualizar datos
function login() {
  const nombre = document.getElementById("nombreInput").value.trim();
  const correo = document.getElementById("correoInput").value.trim();
  const fecha = document.getElementById("fechaInput").value;

  if (!nombre) return;

  const usuario = { nombre, correo, fecha };
  localStorage.setItem("usuario", JSON.stringify(usuario));

  document.getElementById("loginModal").style.display = "none";
  ocultarAccionesPerfil();
  mostrarPerfil(usuario);
  enfocarInput();
}

function mostrarPerfil(usuario) {
  const inicial = usuario.nombre.charAt(0).toUpperCase();
  document.getElementById("loginPlaceholder").innerHTML =
    `<div class="circle-letter" onclick="abrirPerfil()">${inicial}</div>`;
}

function cerrarSesion() {
  localStorage.removeItem("usuario");

  document.getElementById("loginPlaceholder").innerHTML =
    `<button class="login-btn" onclick="mostrarLoginModal()">INICIAR SESIÓN</button>`;

  document.getElementById("loginModal").style.display = "none";
}

// ================= ACCIONES PERFIL =================
function mostrarAccionesPerfil() {
  document.getElementById("perfilAcciones").style.display = "flex";
}

function ocultarAccionesPerfil() {
  document.getElementById("perfilAcciones").style.display = "none";
}

// ================= UTILIDADES =================
function obtenerUsuario() {
  return JSON.parse(localStorage.getItem("usuario"));
}

function limpiarInputs() {
  document.getElementById("nombreInput").value = "";
  document.getElementById("correoInput").value = "";
  document.getElementById("fechaInput").value = "";
}

function enfocarInput() {
  setTimeout(() => {
    document.getElementById("messageInput")?.focus();
  }, 100);
}

// ================= BOTÓN + =================
function togglePlusOptions() {
  const plus = document.getElementById("plusOptions");
  plus.style.display = plus.style.display === "flex" ? "none" : "flex";
}

// ================= CHAT =================
function sendMessage() {
  const input = document.getElementById("messageInput");
  const text = input.value.trim();
  if (!text) return;

  document.getElementById("welcomeMessage").classList.add("hidden");

  addMessage(text, "user-msg");
  addMessage("Lo sentimos, esta función no está disponible por el momento.", "bot-msg");

  input.value = "";
}

function addMessage(text, className) {
  const chat = document.getElementById("messages");
  const msg = document.createElement("div");
  msg.className = `msg ${className}`;
  msg.textContent = text;
  chat.appendChild(msg);
  chat.scrollTop = chat.scrollHeight;
}

// enviar con Enter
document.getElementById("messageInput").addEventListener("keydown", e => {
  if (e.key === "Enter") {
    e.preventDefault();
    sendMessage();
  }
});

// ================= CERRAR MENÚS AL TOCAR FUERA =================
document.addEventListener("click", e => {
  const menu = document.getElementById("menu");
  const menuIcon = document.querySelector(".menu-icon");

  if (menu?.style.display === "flex" && !menu.contains(e.target) && !menuIcon.contains(e.target)) {
    menu.style.display = "none";
  }

  const plusOptions = document.getElementById("plusOptions");
  const plusBtn = document.querySelector(".plus-button");

  if (plusOptions?.style.display === "flex" && !plusOptions.contains(e.target) && !plusBtn.contains(e.target)) {
    plusOptions.style.display = "none";
  }
});

// cerrar modal tocando fuera
document.getElementById("loginModal").addEventListener("click", function (e) {
  if (!document.querySelector(".login-box").contains(e.target)) {
    this.style.display = "none";
    enfocarInput();
  }
});

// ================= MANTENER SESIÓN =================
window.addEventListener("load", () => {
  const usuario = obtenerUsuario();
  if (usuario) {
    mostrarPerfil(usuario);
  }
  enfocarInput();
});
