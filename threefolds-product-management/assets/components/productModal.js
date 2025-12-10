// productModal.js

import { productList } from "../js/app.js";
import Product from "../../modules/productModel.js";
import UI from "../js/ui.js";
import { addAction } from "../js/history.js";

document.addEventListener("DOMContentLoaded", () => {
  const modal = document.getElementById("productModal");
  const openBtn = document.getElementById("openAddProductModal");
  const closeBtn = document.getElementById("closeProductModal");
  const form = document.getElementById("productForm");

  if (!modal || !form) return;

  // ✅ OPEN MODAL
  openBtn.addEventListener("click", () => {
    modal.classList.remove("hidden");
    document.getElementById("productModalTitle").textContent = "Add Product";
    form.reset();
  });

  // ✅ CLOSE MODAL
  closeBtn.addEventListener("click", () => {
    modal.classList.add("hidden");
  });

  // ✅ ADD PRODUCT + UNDO SUPPORT
  form.addEventListener("submit", e => {
    e.preventDefault();

    const product = new Product(
      document.getElementById("productName").value,
      document.getElementById("productBrand").value,
      document.getElementById("productCode").value,
      document.getElementById("productCategory").value,
      Number(document.getElementById("productPrice").value),
      document.getElementById("productImage").value
    );

    // Insert into LinkedList
    productList.insert(product);

    // Add to Undo Stack
    addAction({
      type: "add",
      product,
      timestamp: new Date().toLocaleString()
    });

    // Refresh table
    UI.renderProductsTable();

    // Close modal
    modal.classList.add("hidden");
  });
});