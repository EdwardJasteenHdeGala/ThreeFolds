// graph.js

import { productList } from "../js/app.js";

document.addEventListener("DOMContentLoaded", () => {
  const canvas = document.getElementById("priceTrendChart");
  if (!canvas) return;

  // ✅ Compute average price
  const arr = productList.toArray();
  const prices = arr.map(p => p.price);

  const avgPrice =
    prices.reduce((sum, value) => sum + value, 0) / prices.length;

  // ✅ Render chart
  new Chart(canvas, {
    type: "line",
    data: {
      labels: ["Average Price"],
      datasets: [
        {
          label: "Dog Food Average Price",
          data: [avgPrice],
          borderColor: "#800000",
          backgroundColor: "rgba(128, 0, 0, 0.25)",
          borderWidth: 3,
          pointRadius: 6,
          pointBackgroundColor: "#800000",
          tension: 0.3
        }
      ]
    },
    options: {
      responsive: true,
      scales: {
        y: {
          beginAtZero: false,
          ticks: {
            color: "#800000"
          }
        },
        x: {
          ticks: {
            color: "#800000"
          }
        }
      },
      plugins: {
        legend: {
          labels: {
            color: "#800000"
          }
        }
      }
    }
  });
});