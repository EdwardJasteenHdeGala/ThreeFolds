// linkedList.js

class Node {
    constructor(product) {
      this.product = product;
      this.next = null;
    }
  }
  
  class LinkedList {
    constructor() {
      this.head = null;
      this.length = 0;
    }
  
    // ✅ Insert product at the end
    insert(product) {
      const newNode = new Node(product);
  
      if (!this.head) {
        this.head = newNode;
      } else {
        let curr = this.head;
        while (curr.next) curr = curr.next;
        curr.next = newNode;
      }
  
      this.length++;
    }
  
    // ✅ Delete product by code
    delete(code) {
      if (!this.head) return false;
  
      if (this.head.product.code === code) {
        this.head = this.head.next;
        this.length--;
        return true;
      }
  
      let curr = this.head;
      while (curr.next && curr.next.product.code !== code) {
        curr = curr.next;
      }
  
      if (curr.next) {
        curr.next = curr.next.next;
        this.length--;
        return true;
      }
  
      return false;
    }
  
    // ✅ Update product by code with new data
    update(code, newData) {
      let curr = this.head;
      while (curr) {
        if (curr.product.code === code) {
          Object.assign(curr.product, newData);
          return true;
        }
        curr = curr.next;
      }
      return false;
    }
  
    // ✅ Convert LinkedList -> Array
    toArray() {
      const arr = [];
      let curr = this.head;
      while (curr) {
        arr.push(curr.product);
        curr = curr.next;
      }
      return arr;
    }
  
    // ✅ Reset and load from array
    fromArray(arr) {
      this.head = null;
      this.length = 0;
      arr.forEach(p => this.insert(p));
    }
  }
  
  export default LinkedList;  