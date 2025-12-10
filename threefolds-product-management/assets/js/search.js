// search.js
// Binary Search for product name

const Search = {
    // ✅ Binary search by product name
    binarySearch(arr, targetName) {
      let left = 0;
      let right = arr.length - 1;
      targetName = targetName.toLowerCase();
  
      while (left <= right) {
        const mid = Math.floor((left + right) / 2);
        const midName = arr[mid].name.toLowerCase();
  
        if (midName === targetName) {
          return arr[mid]; // ✅ Found
        }
  
        if (midName < targetName) {
          left = mid + 1;
        } else {
          right = mid - 1;
        }
      }
  
      return null; // ✅ Not found
    }
  };
  
  export default Search;  