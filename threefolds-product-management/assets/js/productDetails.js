// productDetails.js

import { productList, updateQueue } from "./app.js";

document.addEventListener("DOMContentLoaded", () => {
  const params = new URLSearchParams(window.location.search);
  const code = params.get("code");

  const product = productList.toArray().find(p => p.code === code);
  if (!product) return;

  // ✅ Fill product details
  document.getElementById("detailImage").src = product.image;
  document.getElementById("detailName").textContent = product.name;
  document.getElementById("detailBrand").textContent = product.brand;
  document.getElementById("detailCode").textContent = "Code: " + product.code;
  document.getElementById("detailCategory").textContent = "Category: " + product.category;
  document.getElementById("detailPrice").textContent = "₱" + product.price;

  // ✅ Handle price update queue
  const form = document.getElementById("priceUpdateForm");
  const list = document.getElementById("pendingUpdatesList");
  const processBtn = document.getElementById("processQueueBtn");

  form.addEventListener("submit", e => {
    e.preventDefault();

    const newPrice = Number(document.getElementById("newPrice").value);

    updateQueue.enqueue({
      code: product.code,
      newPrice,
      timestamp: new Date().toLocaleString()
    });

    renderQueue();
    form.reset();
  });

  processBtn.addEventListener("click", () => {
    while (!updateQueue.isEmpty()) {
      const update = updateQueue.dequeue();
      productList.update(update.code, { price: update.newPrice });
    }

    const updated = productList.toArray().find(p => p.code === code);
    document.getElementById("detailPrice").textContent = "₱" + updated.price;

    renderQueue();
  });

  function renderQueue() {
    list.innerHTML = "";

    updateQueue.toArray().forEach(update => {
      const li = document.createElement("li");
      li.textContent = `New Price: ₱${update.newPrice} — ${update.timestamp}`;
      list.appendChild(li);
    });
  }

  renderQueue();
});