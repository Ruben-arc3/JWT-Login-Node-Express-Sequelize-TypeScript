const API = "http://localhost:3000/products";
const token = localStorage.getItem("token");

const table = document.getElementById("productsTable");
const total = document.getElementById("totalProducts");


async function loadProducts() {
  const res = await fetch(API, {
    headers: { "Authorization": "Bearer " + token }
  });

  const data = await res.json();
  table.innerHTML = "";
  total.innerText = data.length;

  data.forEach(p => {
    table.innerHTML += `
      <tr>
        <td>${p.id}</td>
        <td>${p.productName}</td>
        <td>${p.descripcion}</td>
        <td>
          <button class="btn btn-warning btn-sm" onclick='openEdit(${JSON.stringify(p)})'>
            <i class="bi bi-pencil"></i>
          </button>
          <button class="btn btn-danger btn-sm" onclick="deleteProduct(${p.id})">
            <i class="bi bi-trash"></i>
          </button>
        </td>
      </tr>
    `;
  });
}

loadProducts();

function openCreate() {
  document.getElementById("productId").value = "";
  document.getElementById("productName").value = "";
  document.getElementById("productDesc").value = "";
  document.getElementById("modalTitle").innerText = "Nuevo Producto";

  new bootstrap.Modal(document.getElementById("productModal")).show();
}


function openEdit(product) {
  document.getElementById("productId").value = product.id;
  document.getElementById("productName").value = product.productName;
  document.getElementById("productDesc").value = product.descripcion;
  document.getElementById("modalTitle").innerText = "Editar Producto";

  new bootstrap.Modal(document.getElementById("productModal")).show();
}

async function saveProduct() {
  const id = document.getElementById("productId").value;
  const name = document.getElementById("productName").value;
  const desc = document.getElementById("productDesc").value;

  const method = id ? "PATCH" : "POST";
  const url = id ? `${API}/${id}` : API;

  const res = await fetch(url, {
    method,
    headers: {
      "Content-Type": "application/json",
      "Authorization": "Bearer " + token
    },
    body: JSON.stringify({
      productName: name,
      descripcion: desc
    })
  });

  const data = await res.json();

  if (res.ok) {
    alert(data.msg || "Guardado correctamente");
    loadProducts();
    bootstrap.Modal.getInstance(document.getElementById("productModal")).hide();
  } else {
    alert(data.msg || "Error");
  }
}


async function deleteProduct(id) {
  if (!confirm("¿Eliminar producto?")) return;

  const res = await fetch(`${API}/${id}`, {
    method: "DELETE",
    headers: {
      "Authorization": "Bearer " + token
    }
  });

  const data = await res.json();

  if (res.ok) {
    alert(data.msg || "Eliminado");
    loadProducts();
  } else {
    alert(data.msg || "Error al eliminar");
  }
}

function logout() {
  localStorage.removeItem("token");
  location.href = "index.html";
}
