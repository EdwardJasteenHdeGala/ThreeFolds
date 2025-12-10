// queue.js

class Queue {
    constructor() {
      this.items = [];
    }
  
    // ✅ Add item to the back of the queue
    enqueue(item) {
      this.items.push(item);
    }
  
    // ✅ Remove and return the first item
    dequeue() {
      return this.items.shift();
    }
  
    // ✅ View the first item without removing
    front() {
      return this.items[0];
    }
  
    // ✅ Check if queue is empty
    isEmpty() {
      return this.items.length === 0;
    }
  
    // ✅ Convert queue to array (useful for rendering)
    toArray() {
      return [...this.items];
    }
  }
  
  export default Queue;  