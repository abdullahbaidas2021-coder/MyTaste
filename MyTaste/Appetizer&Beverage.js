function filterMenu() {
    const category = document.getElementById("categorySelect").value;
    const mainTable = document.getElementById("menu");
    const filteredTables = document.querySelectorAll(".filtered-table");

    if (category === "all") {
        mainTable.style.display = "block";
        filteredTables.forEach(table => table.style.display = "none");
    } else {
        mainTable.style.display = "none";
        filteredTables.forEach(table => {
            if (table.classList.contains(category)) {
                table.style.display = "block";
            } else {
                table.style.display = "none";
            }
        });
    }
}

function addToCart(itemName, price) {
    alert(itemName + " added to cart! Price: " + price + " SAR");
    // In a real implementation, you would add the item to a cart array or send to server
}
