// history.js

import { undoStack, redoStack, productList } from "./app.js";
import UI from "./ui.js";

// ✅ Add action to Undo stack
export function addAction(action) {
  undoStack.push(action);
  redoStack.clear();
  renderActivityLog();
}

// ✅ Undo last action
export function undo() {
  if (undoStack.isEmpty()) return;

  const action = undoStack.pop();
  redoStack.push(action);

  switch (action.type) {
    case "add":
      productList.delete(action.product.code);
      break;

    case "delete":
      productList.insert(action.product);
      break;

    case "update":
      productList.update(action.code, action.oldData);
      break;
  }

  UI.renderProductsTable();
  renderActivityLog();
}

// ✅ Redo last undone action
export function redo() {
  if (redoStack.isEmpty()) return;

  const action = redoStack.pop();
  undoStack.push(action);

  switch (action.type) {
    case "add":
      productList.insert(action.product);
      break;

    case "delete":
      productList.delete(action.product.code);
      break;

    case "update":
      productList.update(action.code, action.newData);
      break;
  }

  UI.renderProductsTable();
  renderActivityLog();
}

// ✅ Render activity log in dashboard
export function renderActivityLog() {
  const list = document.getElementById("activityList");
  if (!list) return;

  list.innerHTML = "";

  undoStack.items.slice().reverse().forEach(a => {
    const li = document.createElement("li");
    li.textContent = `${a.type.toUpperCase()} — ${a.timestamp}`;
    list.appendChild(li);
  });
}