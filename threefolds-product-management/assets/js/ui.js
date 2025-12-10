// ui.js

import { productList } from "./app.js";

const UI = {
  // ✅ Render product table (default view)
  renderProductsTable() {
    const tbody = document.getElementById("productsTableBody");
    if (!tbody) return;

    const arr = productList.toArray();
    tbody.innerHTML = "";

    arr.forEach(product => {
      const row = document.createElement("tr");

      row.innerHTML = `
        <td><img src="${product.image}" alt=""></td>
        <td>${product.name}</td>
        <td>${product.brand}</td>
        <td>${product.category}</td>
        <td>₱${product.price}</td>
        <td>${product.code}</td>
        <td class="action-btns">
          <button class="btn btn-primary" onclick="window.location.href='product-details.html?code=${product.code}'">View</button>
          <button class="btn btn-outline" onclick="deleteProduct('${product.code}')">Delete</button>
        </td>
      `;

      tbody.appendChild(row);
    });
  }
};

export default UI;