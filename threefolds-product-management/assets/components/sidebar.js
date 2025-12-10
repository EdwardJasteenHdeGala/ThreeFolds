// sidebar.js

document.addEventListener("DOMContentLoaded", () => {
    const sidebar = document.getElementById("sidebar");
    if (!sidebar) return;
  
    sidebar.innerHTML = `
      <h2>Navigation</h2>
      <ul>
        <li onclick="window.location.href='dashboard.html'">Dashboard</li>
        <li onclick="window.location.href='products.html'">Products</li>
        <li onclick="alert('History viewer coming soon')">History</li>
        <li onclick="alert('Settings coming soon')">Settings</li>
      </ul>
    `;
  });  