// stack.js

class Stack {
    constructor() {
      this.items = [];
    }
  
    // ✅ Add item to top of stack
    push(item) {
      this.items.push(item);
    }
  
    // ✅ Remove and return top item
    pop() {
      return this.items.pop();
    }
  
    // ✅ View top item without removing
    peek() {
      return this.items[this.items.length - 1];
    }
  
    // ✅ Check if stack is empty
    isEmpty() {
      return this.items.length === 0;
    }
  
    // ✅ Clear stack
    clear() {
      this.items = [];
    }
  }
  
  export default Stack;  