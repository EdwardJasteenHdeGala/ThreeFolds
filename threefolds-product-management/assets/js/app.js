// app.js

import Storage from "./storage.js";
import LinkedList from "./linkedList.js";
import Stack from "./stack.js";
import Queue from "./queue.js";

// ✅ Core data structures
export const productList = new LinkedList();
export const undoStack = new Stack();
export const redoStack = new Stack();
export const updateQueue = new Queue();

// ✅ Initialize app: load products into LinkedList
async function init() {
  const data = await Storage.loadProducts();

  data.forEach(p => {
    productList.insert(p);
  });
}

// Run initialization
init();