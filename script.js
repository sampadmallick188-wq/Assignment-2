const API ="https://www.thecocktaildb.com/api/json/v1/1/search.php";

const drinksBox = document.getElementById("drinks");
const message = document.getElementById("message");
const groupList = document.getElementById("group-list");
const count =  document.getElementById("count");

function showMessage(text) {
    message.textContent = text;
    message.classList.toggle("d-none",text === "");
}

async function loadDrinks(query) {
    drinksBox.innerHTML = "";
    showMessage("Loading...");
    try {
        const res = await fetch(API + query);
        const data = await res.json(); 

        // Question 2: not found
        if (!Array.isArray(data.drinks)) { 
            showMessage("Drink not found. Try another name.");
            return;
        }
        showMessage("");
        showDrinks(data.drinks);
    } catch (error) {
        showMessage("Could not load drinks.Check your internet and try again.");
    }
}

// Question 3: drink card
function showDrinks(drinks) {
    drinksBox.innerHTML = "";
    drinks.forEach(drink => {
        const col = document.createElement("div");
        col.className = "col-sm-6 col-xl-4";
        col.innerHTML = `
        <div class="card drink-card">
        <img src="${drink.strDrinkThumb}" class="card-img-top" alt="${drink.strDrink}">
        <div class="card-body">
        <h3 class="h5">${drink.strDrink}</h3>
        <p class="mb-1"><b>Category:</b> ${drink.strCategory}</p>
        <p>${(drink.strInstructions || "").slice(0,15)}...</p>
        <button class="btn btn-success btn-sm add-btn">Add to group</button>
        <button class="btn btn-outline-dark btn-sm details-btn">Details</button>
        </div>
        </div>`;
        col.querySelector(".add-btn").addEventListener("click", () => addToGroup(drink));
        col.querySelector(".details-btn").addEventListener("click", () => showDetails(drink));
        drinksBox.appendChild(col);
    });
}

// Question 5 and 6: add to group,maximum 7
function addToGroup(drink) {
    if (groupList.children.length >= 7) {
        alert("You cannot add more than 7 drinks to a group!");
        return;
    }
    const row = document.createElement("tr");
    row.innerHTML = `
    <td>${groupList.children.length + 1}</td>
    <td><img src="${drink.strDrinkThumb}" class="group-img"></td>
    <td>${drink.strDrink}</td>`;
    groupList.appendChild(row);
    count.textContent = groupList.children.length;
}

// Question 7: modal with drink information
function showDetails(drink) {
    document.getElementById("modal-title").textContent = drink.strDrink;
    document.getElementById("modal-body").innerHTML = `
    <img src="${drink.strDrinkThumb}" class="img-fluid rounded mb-3" alt="${drink.strDrink}">
    <p><b>Category:</b> ${drink.strCategory}</p>
    <p><b>Type:</b> ${drink.strAlcoholic}</p>
    <p><b>Glass:</b> ${drink.strGlass}</p>
    <p><b>First ingredient:</b> ${drink.strIngredient1 || "Not listed"}</p>
    <p><b>Instructions:</b> ${drink.strInstructions}</p>`;
    bootstrap.Modal.getOrCreateInstance(document.getElementById("details-modal")).show();
}

document.getElementById("search-form").addEventListener("submit", event => {
    event.preventDefault();
    const text = document.getElementById("search-input").value.trim();
    loadDrinks(text ? "?s=" + encodeURIComponent(text) : "?f=a");
});

// Question 1: default drinks on first load
loadDrinks("?f=a");

