const API = "http://localhost:3000"; // ajusta si tu API está en otra URL

// Elementos y listeners
document.getElementById("btnRegister").addEventListener("click", register);
document.getElementById("btnLogin").addEventListener("click", login);

// REGISTRO
async function register() {
  const userName = document.getElementById("regUser").value.trim();
  const password = document.getElementById("regPass").value;

  document.getElementById("regMsg").innerText = "";

  if (!userName || !password) {
    document.getElementById("regMsg").innerText = "Usuario y contraseña son obligatorios";
    return;
  }

  try {
    const res = await fetch(`${API}/users`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ userName, password })
    });

    const data = await res.json();

    if (!res.ok) {
      document.getElementById("regMsg").innerText = data.msg || "Error al registrar";
      return;
    }

    document.getElementById("regMsg").innerText = data.msg || "Usuario creado correctamente";
    // limpiar campos
    document.getElementById("regUser").value = "";
    document.getElementById("regPass").value = "";

  } catch (err) {
    console.error(err);
    document.getElementById("regMsg").innerText = "Error de conexión con el servidor";
  }
}

// LOGIN
async function login() {
  const userName = document.getElementById("loginUser").value.trim();
  const password = document.getElementById("loginPass").value;

  document.getElementById("loginMsg").innerText = "";

  if (!userName || !password) {
    document.getElementById("loginMsg").innerText = "Usuario y contraseña son obligatorios";
    return;
  }

  try {
    const res = await fetch(`${API}/users/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ userName, password })
    });

    const data = await res.json();

    if (!res.ok) {
      document.getElementById("loginMsg").innerText = data.msg || "Error en el login";
      return;
    }

    if (data.token) {
      // guardamos token en localStorage
      localStorage.setItem("token", data.token);
      // redirigimos a products
      window.location.href = "products.html";
    } else {
      document.getElementById("loginMsg").innerText = "Respuesta inesperada del servidor";
    }

  } catch (err) {
    console.error(err);
    document.getElementById("loginMsg").innerText = "Error de conexión con el servidor";
  }
}
