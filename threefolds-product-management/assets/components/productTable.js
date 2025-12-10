// productTable.js

import UI from "../js/ui.js";
import { productList } from "../js/app.js";
import Sorting from "../js/sorting.js";
import { addAction } from "../js/history.js";

document.addEventListener("DOMContentLoaded", () => {
  const searchInput = document.getElementById("searchInput");
  const brandFilter = document.getElementById("brandFilter");
  const categoryFilter = document.getElementById("categoryFilter");
  const sortSelect = document.getElementById("sortSelect");

  if (!searchInput) return;

  // ✅ Populate brand filter
  const brands = [...new Set(productList.toArray().map(p => p.brand))];
  brands.forEach(b => {
    const opt = document.createElement("option");
    opt.value = b;
    opt.textContent = b;
    brandFilter.appendChild(opt);
  });

  // ✅ Apply search, filter, sort
  function applyFilters() {
    let arr = productList.toArray();

    // Search
    const search = searchInput.value.toLowerCase();
    if (search) {
      arr = arr.filter(p => p.name.toLowerCase().includes(search));
    }

    // Brand filter
    if (brandFilter.value) {
      arr = arr.filter(p => p.brand === brandFilter.value);
    }

    // Category filter
    if (categoryFilter.value) {
      arr = arr.filter(p => p.category === categoryFilter.value);
    }

    // Sorting
    switch (sortSelect.value) {
      case "name-asc":
        arr = Sorting.sortByNameAsc(arr);
        break;
      case "name-desc":
        arr = Sorting.sortByNameDesc(arr);
        break;
      case "price-asc":
        arr = Sorting.sortByPriceAsc(arr);
        break;
      case "price-desc":
        arr = Sorting.sortByPriceDesc(arr);
        break;
    }

    renderFilteredTable(arr);
  }

  // ✅ Render filtered table
  function renderFilteredTable(arr) {
    const tbody = document.getElementById("productsTableBody");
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

  // ✅ Event listeners
  searchInput.addEventListener("input", applyFilters);
  brandFilter.addEventListener("change", applyFilters);
  categoryFilter.addEventListener("change", applyFilters);
  sortSelect.addEventListener("change", applyFilters);

  // ✅ Initial render
  UI.renderProductsTable();
});

// ✅ DELETE PRODUCT + UNDO SUPPORT
window.deleteProduct = function(code) {
  const arr = productList.toArray();
  const product = arr.find(p => p.code === code);
  if (!product) return;

  productList.delete(code);

  addAction({
    type: "delete",
    product,
    timestamp: new Date().toLocaleString()
  });

  UI.renderProductsTable();
};