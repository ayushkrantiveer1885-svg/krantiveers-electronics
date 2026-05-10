const products = [
  { name: "Smartphone", price: 25000, img: "https://upload.wikimedia.org/wikipedia/commons/3/3a/IPhone_12_Pro_Blue.svg" },
  { name: "Laptop", price: 55000, img: "https://upload.wikimedia.org/wikipedia/commons/3/3d/Laptop_open.jpg" },
  { name: "Headphones", price: 2000, img: "https://upload.wikimedia.org/wikipedia/commons/2/21/Headphones_Studio.jpg" },
  { name: "Tablet", price: 15000, img: "https://upload.wikimedia.org/wikipedia/commons/1/1e/IPad_Air.png" },
  { name: "Smartwatch", price: 8000, img: "https://upload.wikimedia.org/wikipedia/commons/8/8e/Apple_Watch.png" },
  { name: "Camera", price: 30000, img: "https://upload.wikimedia.org/wikipedia/commons/3/3e/Canon_EOS_5D_Mark_IV.jpg" },
  { name: "Bluetooth Speaker", price: 4000, img: "https://upload.wikimedia.org/wikipedia/commons/7/7e/JBL_Bluetooth_Speaker.jpg" },
  { name: "Gaming Console", price: 35000, img: "https://upload.wikimedia.org/wikipedia/commons/0/0d/PlayStation_5_console.jpg" },
  { name: "Monitor", price: 12000, img: "https://upload.wikimedia.org/wikipedia/commons/6/6a/Computer_monitor.jpg" },
  { name: "Keyboard", price: 1500, img: "https://upload.wikimedia.org/wikipedia/commons/4/4e/Mechanical_keyboard.jpg" },
  { name: "Mouse", price: 800, img: "https://upload.wikimedia.org/wikipedia/commons/6/6d/Computer_mouse.jpg" }
];

let cart = {};

function renderProducts(list = products) {
  const container = document.getElementById("products");
  container.innerHTML = "";
  list.forEach((p) => {
    const div = document.createElement("div");
    div.className = "product";
    div.innerHTML = `
      <img src="${p.img}" alt="${p.name}">
      <h2>${p.name}</h2>
      <p>Price: ₹${p.price}</p>
      <div class="qty-controls">
        <button onclick="changeQty('${p.name}', ${p.price}, -1)">-</button>
        <span id="qty-${p.name}">${cart[p.name]?.qty || 0}</span>
        <button onclick="changeQty('${p.name}', ${p.price}, 1)">+</button>
      </div>
    `;
    container.appendChild(div);
  });
  updateDate();
}

// (rest of your functions remain unchanged)

function changeQty(name, price, delta) {
  if (!cart[name]) cart[name] = { price: price, qty: 0 };
  cart[name].qty = Math.max(0, cart[name].qty + delta);
  document.getElementById(`qty-${name}`).innerText = cart[name].qty;
  updateBill();
}

function updateBill() {
  const billBody = document.getElementById("bill-body");
  billBody.innerHTML = "";
  let grandTotal = 0;

  for (let item in cart) {
    if (cart[item].qty > 0) {
      const total = cart[item].price * cart[item].qty;
      grandTotal += total;
      billBody.innerHTML += `
        <tr>
          <td>${item}</td>
          <td>₹${cart[item].price}</td>
          <td>${cart[item].qty}</td>
          <td>₹${total}</td>
        </tr>
      `;
    }
  }

  document.getElementById("grand-total").innerHTML = `<strong>Grand Total: ₹${grandTotal}</strong>`;
}

function updateDate() {
  const today = new Date();
  const dateStr = today.toLocaleDateString();
  document.getElementById("bill-date").innerText = "Date: " + dateStr;
}

function printBill() {
  let billContent = `
    <h2>Krantiveers Electronics Bill</h2>
    <p>Date: ${new Date().toLocaleDateString()}</p>
    <p><strong>Address:</strong> 123 MG Road, Bengaluru, India</p>
    <table border="1" cellspacing="0" cellpadding="5">
      <tr><th>Item</th><th>Price</th><th>Quantity</th><th>Total</th></tr>
  `;
  let grandTotal = 0;

  for (let item in cart) {
    if (cart[item].qty > 0) {
      const total = cart[item].price * cart[item].qty;
      grandTotal += total;
      billContent += `<tr><td>${item}</td><td>₹${cart[item].price}</td><td>${cart[item].qty}</td><td>₹${total}</td></tr>`;
    }
  }

  billContent += `</table><p><strong>Grand Total: ₹${grandTotal}</strong></p>`;
  const billWindow = window.open('', '', 'width=500,height=500');
  billWindow.document.write(`<html><body>${billContent}<button onclick="window.print()">Print Bill</button></body></html>`);
}

function filterProducts() {
  const query = document.getElementById("search").value.toLowerCase();
  const filtered = products.filter(p => p.name.toLowerCase().includes(query));
  renderProducts(filtered);
}

renderProducts();
