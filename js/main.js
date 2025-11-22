// main.js
import { MealAPI } from "./api.js";
import { UI } from "./ui.js";
import { Sidebar } from "./sidebar.js";
import { ContactForm } from "./contact.js";

const mealsContainer = document.getElementById("mealsContainer");
const burgerIcon = document.querySelector(".open-close-icon");
const navTab = document.querySelector(".nav-tab");
const navHeader = document.querySelector(".nav-header");
const links = document.querySelectorAll(".links ul li");
const loaderOverlay = document.querySelector(".loader-overlay");


const sidebar = new Sidebar(burgerIcon, navTab, navHeader, links);
const ui = new UI(mealsContainer);
const contactForm = new ContactForm(mealsContainer);


function showLoader() {
  loaderOverlay.style.display = "flex";
}

function hideLoader() {
  loaderOverlay.style.display = "none";
}

window.addEventListener("DOMContentLoaded", async () => {
  showLoader();
  const meals = await MealAPI.fetchMeals();
  ui.displayMeals(meals);
  hideLoader();
});


function handleLinkClick(callback) {
  sidebar.close();
  callback();
}


document.querySelector("#searchLink").addEventListener("click", () => {
  handleLinkClick(() => {
    mealsContainer.innerHTML = `
      <div class="row mb-4 g-2">
        <div class="col-md-6">
          <input type="text" id="searchByName" class="form-control" placeholder="Search by Meal Name">
        </div>
        <div class="col-md-6">
          <input type="text" id="searchByLetter" class="form-control" placeholder="Search by First Letter" maxlength="1">
        </div>
      </div>
      <div class="row" id="searchResults"></div>
    `;

    const searchByName = document.getElementById("searchByName");
    const searchByLetter = document.getElementById("searchByLetter");
    const searchResults = document.getElementById("searchResults");

   
    searchByName.addEventListener("input", async () => {
      const query = searchByName.value.trim();
      if (query.length > 0) {
        showLoader();
        const meals = await MealAPI.searchByName(query);
        ui.displayMealsInContainer(meals, searchResults);
        hideLoader();
      } else {
        searchResults.innerHTML = "";
      }
    });

    searchByLetter.addEventListener("input", async () => {
      const query = searchByLetter.value.trim();
      if (query.length === 1) {
        showLoader();
        const meals = await MealAPI.searchByLetter(query);
        ui.displayMealsInContainer(meals, searchResults);
        hideLoader();
      } else {
        searchResults.innerHTML = "";
      }
    });
  });
});


document.querySelector("#categoriesLink").addEventListener("click", () => {
  handleLinkClick(async () => {
    showLoader();
    await ui.showCategories();
    hideLoader();
  });
});


document.querySelector("#areasLink").addEventListener("click", () => {
  handleLinkClick(async () => {
    showLoader();
    await ui.showAreas();
    hideLoader();
  });
});

document.querySelector("#ingredientsLink").addEventListener("click", () => {
  handleLinkClick(async () => {
    showLoader();
    await ui.showIngredients();
    hideLoader();
  });
});


document.querySelector("#contactLink").addEventListener("click", () => {
  handleLinkClick(() => {
    contactForm.render();
  });
});
