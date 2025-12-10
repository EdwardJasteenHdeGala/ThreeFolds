// storage.js
// Handles loading and (future) saving of the JSON database

const Storage = {
    // ✅ Load products from JSON file
    async loadProducts() {
      try {
        const response = await fetch("data/products.json");
        const data = await response.json();
        return data;
      } catch (err) {
        console.error("Error loading products.json:", err);
        return [];
      }
    },
  
    // ✅ Placeholder for future backend saving
    async saveProducts(products) {
      // Browsers cannot write to local files.
      // This is here for future server integration.
      console.warn("saveProducts() is disabled in browser-only mode.");
    }
  };
  
  export default Storage;  