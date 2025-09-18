  function filterMenu() {
    const category = document.getElementById("categorySelect").value;
    const tables = document.querySelectorAll(".burger-table");

    tables.forEach(table => {
      if (table.classList.contains(category)) {
        table.style.display = "block";
      } else {
        table.style.display = "none";
      }
    });

    if (category === "none") {
      tables.forEach(table => table.style.display = "none");
    }
  }
