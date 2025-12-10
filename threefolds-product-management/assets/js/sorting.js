// sorting.js

const Sorting = {
    // ✅ Sort by name A → Z
    sortByNameAsc(arr) {
      return [...arr].sort((a, b) =>
        a.name.localeCompare(b.name)
      );
    },
  
    // ✅ Sort by name Z → A
    sortByNameDesc(arr) {
      return [...arr].sort((a, b) =>
        b.name.localeCompare(a.name)
      );
    },
  
    // ✅ Sort by price Low → High
    sortByPriceAsc(arr) {
      return [...arr].sort((a, b) => a.price - b.price);
    },
  
    // ✅ Sort by price High → Low
    sortByPriceDesc(arr) {
      return [...arr].sort((a, b) => b.price - a.price);
    }
  };
  
  export default Sorting;  