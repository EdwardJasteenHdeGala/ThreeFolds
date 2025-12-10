// dashboardCards.js

import { productList, updateQueue } from "./app.js";

document.addEventListener("DOMContentLoaded", () => {
  const container = document.getElementById("dashboardCards");
  if (!container) return;

  function renderCards() {
    const totalProducts = productList.length;
    const totalBrands = new Set(productList.toArray().map(p => p.brand)).size;
    const pendingUpdates = updateQueue.toArray().length;

    container.innerHTML = `
      <div class="card">
        <h3>Total Products</h3>
        <p>${totalProducts}</p>
      </div>

      <div class="card">
        <h3>Brands</h3>
        <p>${totalBrands}</p>
      </div>

      <div class="card">
        <h3>Pending Updates</h3>
        <p>${pendingUpdates}</p>
      </div>
    `;
  }

  renderCards();
});