
//-------------------------------------------------- LOGIN FUNCTION ----------------------------------------------------
function login() {
    var username = document.getElementById("username").value;
    var password = document.getElementById("password").value;
    var role = document.getElementById("role").value;
    var message = document.getElementById("login-message");

    if (role == "manager" && username == "manager" && password == "1234") {
        openDashboard("manager");
    }
    else if (role == "staff" && username == "staff" && password == "1234") {
        openDashboard("staff");
    }
    else {
        message.textContent = "Invalid username or password!";
    }
}

//-------------------------------------------------- OPEN DASHBOARD BASED ON ROLE ----------------------------------------------------
function openDashboard(role) {
    document.getElementById("login-page").classList.add("hidden");
    document.getElementById("app").classList.remove("hidden");

    document.getElementById("role-label").textContent = role;
    document.getElementById("logged-user").textContent = "Logged in as " + role;

    if (role == "manager") {
        document.getElementById("manager-dashboard").classList.remove("hidden");
        document.getElementById("staff-dashboard").classList.add("hidden");

        var managerLinks = document.getElementsByClassName("manager-only");

        for (var i = 0; i < managerLinks.length; i++) {
            managerLinks[i].classList.remove("hidden");
        }

        document.getElementById("welcome-heading").textContent = "Welcome, Manager!";
        document.getElementById("welcome-text").textContent =
            "Monitor your store's inventory and sales performance.";
    }
    else {
        document.getElementById("manager-dashboard").classList.add("hidden");
        document.getElementById("staff-dashboard").classList.remove("hidden");

        var managerLinks = document.getElementsByClassName("manager-only");

        for (var i = 0; i < managerLinks.length; i++) {
            managerLinks[i].classList.add("hidden");
        }

        document.getElementById("welcome-heading").textContent = "Welcome, Staff!";
        document.getElementById("welcome-text").textContent =
            "Manage products and record daily sales.";
    }

    showPage("dashboard", document.querySelector(".nav-link"));
}

//-------------------------------------------------- PAGE NAVIGATION ----------------------------------------------------
function showPage(pageName, clickedLink) {
    var pages = document.getElementsByClassName("page");
    var links = document.getElementsByClassName("nav-link");

    for (var i = 0; i < pages.length; i++) {
        pages[i].classList.remove("active-page");
    }

    for (var i = 0; i < links.length; i++) {
        links[i].classList.remove("active");
    }

    document.getElementById(pageName).classList.add("active-page");

    if (clickedLink) {
        clickedLink.classList.add("active");
    }

    document.getElementById("page-heading").textContent =
        pageName.charAt(0).toUpperCase() + pageName.slice(1);

    return false;
}

//-------------------------------------------------- PRODUCT SEARCH ----------------------------------------------------
function searchProducts() {
    var searchValue = document.getElementById("product-search").value.toLowerCase();
    var table = document.getElementById("product-table");
    var rows = table.getElementsByTagName("tr");

    for (var i = 1; i < rows.length; i++) {
        var productName = rows[i].getElementsByTagName("td")[1].textContent.toLowerCase();

        if (productName.includes(searchValue)) {
            rows[i].style.display = "";
        }
        else {
            rows[i].style.display = "none";
        }
    }
}

//-------------------------------------------------- RECORD A SALE AND UPDATE STOCK ----------------------------------------------------
function recordSale() {
    var productID = document.getElementById("sale-product").value;
    var quantity = Number(document.getElementById("sale-quantity").value);
    var message = document.getElementById("sale-message");

    var table = document.getElementById("product-table");
    var rows = table.getElementsByTagName("tr");
    var found = false;

    if (productID == "" || quantity <= 0) {
        message.textContent = "Please enter a valid product ID and quantity.";
        return;
    }

    for (var i = 1; i < rows.length; i++) {
        var cells = rows[i].getElementsByTagName("td");

        if (cells[0].textContent == productID) {
            found = true;

            var currentStock = Number(cells[3].textContent);

            if (quantity > currentStock) {
                message.textContent = "Not enough stock available!";
            }
            else {
                var newStock = currentStock - quantity;
                cells[3].textContent = newStock;

                if (newStock <= 10) {
                    cells[5].innerHTML = '<span class="status low">Low Stock</span>';
                }
                else {
                    cells[5].innerHTML = '<span class="status good">Available</span>';
                }

                message.textContent = "Sale recorded successfully!";

                var salesTable = document.getElementById("recent-sales");
                var newRow = salesTable.insertRow(0);

                newRow.insertCell(0).textContent = cells[1].textContent;
                newRow.insertCell(1).textContent = quantity;
                newRow.insertCell(2).textContent = "Completed";

                document.getElementById("sale-product").value = "";
                document.getElementById("sale-quantity").value = "";
            }

            break;
        }
    }

    if (found == false) {
        message.textContent = "Product ID not found!";
    }
}

//-------------------------------------------------- LOGOUT ----------------------------------------------------
function logout() {
    document.getElementById("app").classList.add("hidden");
    document.getElementById("login-page").classList.remove("hidden");

    document.getElementById("username").value = "";
    document.getElementById("password").value = "";
    document.getElementById("login-message").textContent = "";
}
