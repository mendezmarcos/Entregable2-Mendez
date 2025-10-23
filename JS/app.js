let productos = [];
let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

const contenedorProductos = document.getElementById("productos");
const listaCarrito = document.getElementById("lista-carrito");
const totalCompra = document.getElementById("total");
const btnVaciar = document.getElementById("vaciar-carrito");
const btnFinalizar = document.getElementById("finalizar-compra");
const mensajes = document.getElementById("mensajes");


fetch("./data/productos.json")
  .then(response => response.json())
  .then(data => {
    productos = data;
    mostrarProductos();
    actualizarCarrito();
  })
  .catch(err => mostrarMensaje("Error al cargar los productos", "error"));

function mostrarProductos() {
  contenedorProductos.innerHTML = "";
  productos.forEach(producto => {
    const div = document.createElement("div");
    div.classList.add("producto");
    div.innerHTML = `
      <img src="${producto.imagen}" alt="${producto.nombre}">
      <h3>${producto.nombre}</h3>
      <p>Precio: $${producto.precio.toLocaleString()}</p>
      <button data-id="${producto.id}">Agregar al carrito</button>
    `;
    contenedorProductos.appendChild(div);
  });
}

function actualizarCarrito() {
  listaCarrito.innerHTML = "";
  let total = 0;

  carrito.forEach(item => {
    const li = document.createElement("li");
    li.textContent = `${item.nombre} - $${item.precio.toLocaleString()}`;
    listaCarrito.appendChild(li);
    total += item.precio;
  });

  totalCompra.textContent = `Total: $${total.toLocaleString()}`;
  localStorage.setItem("carrito", JSON.stringify(carrito));
}

function mostrarMensaje(texto, tipo="info") {
  mensajes.textContent = texto;
  mensajes.className = tipo;
  setTimeout(() => mensajes.textContent = "", 3000);
}


contenedorProductos.addEventListener("click", e => {
  if (e.target.tagName === "BUTTON") {
    const id = parseInt(e.target.dataset.id);
    const producto = productos.find(p => p.id === id);
    carrito.push(producto);
    actualizarCarrito();
    mostrarMensaje(`🎮 Agregaste ${producto.nombre} al carrito.`, "exito");
  }
});

btnVaciar.addEventListener("click", () => {
  if (carrito.length === 0) {
    mostrarMensaje("⚠️ No hay productos en el carrito para vaciar.", "error");
    return;
  }
  carrito = [];
  actualizarCarrito();
  localStorage.removeItem("carrito");
  mostrarMensaje("🗑️ Carrito vaciado correctamente.", "exito");
});

btnFinalizar.addEventListener("click", () => {
  if (carrito.length === 0) {
    mostrarMensaje("Tu carrito está vacío. Agregá algún juego antes de finalizar la compra.", "error");
    return;
  }
  carrito = [];
  actualizarCarrito();
  localStorage.removeItem("carrito");
  mostrarMensaje("✅ ¡Gracias por tu compra! Tu pedido fue procesado con éxito.", "exito");
});
