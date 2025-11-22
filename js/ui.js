// ui.js
import { MealAPI } from "./api.js";

function showLoader() {
  document.querySelector(".loader-overlay").style.display = "flex";
}
function hideLoader() {
  document.querySelector(".loader-overlay").style.display = "none";
}

export class UI {
  constructor(container) {
    this.container = container;
  }

  displayMeals(meals) {
    this.container.innerHTML = "";
    meals.forEach((meal) => {
      const mealDiv = document.createElement("div");
      mealDiv.classList.add("col-sm-6", "col-md-4", "col-lg-3", "mb-4");
      mealDiv.innerHTML = `
        <div class="card h-100">
          <img src="${meal.strMealThumb}" class="card-img-top" alt="${meal.strMeal}">
          <div class="card-overlay fs-5">${meal.strMeal}</div>
        </div>
      `;
      this.container.appendChild(mealDiv);

      mealDiv.querySelector(".card").addEventListener("click", () => {
        this.showMealDetails(meal.idMeal);
      });
    });
  }

  async showMealDetails(mealID) {
      showLoader();
    const meal = await MealAPI.fetchMealById(mealID);
       hideLoader();
    if (!meal) return this.showError("Something went wrong in Meal Details!");

    let ingredients = "";
    for (let i = 1; i <= 20; i++) {
      const ingredient = meal[`strIngredient${i}`];
      const measure = meal[`strMeasure${i}`];
      if (ingredient && ingredient.trim() !== "") {
        ingredients += `<span class="badge me-1 mb-1">${measure} - ${ingredient}</span>`;
      }
    }
    const tags = meal.strTags ? meal.strTags.split(",").join(", ") : "None";

    this.container.innerHTML = `
      <div class="col-12 text-white">
        <button class="btn btn-info rounded-pill mb-3" id="backBtn">Back to meals</button>
        <div class="row">
          <div class="col-md-4 mb-3 d-flex flex-column align-items-center">
            <img src="${
              meal.strMealThumb
            }" class="img-fluid mb-2 rounded-5" alt="${meal.strMeal}">
            <div class="bg-warning bg-opacity-50 p-2 rounded text-center w-100">
              <h4 class="m-0">${meal.strMeal}</h4>
            </div>
          </div>
          <div class="col-md-8">
            <h3><strong>Category:</strong> ${meal.strCategory}</h3>
            <h3><strong>Area:</strong> ${meal.strArea}</h3>
            <h4><strong>Instructions:</strong></h4>
            <p>${meal.strInstructions}</p>
            <h4><strong>Recipes:</strong></h4>
            <div class="d-flex flex-wrap mb-3">${ingredients}</div>
            <h4><strong>Tags:</strong> ${tags}</h4>
            <div class="mb-2">
              <a href="${
                meal.strSource || "#"
              }" target="_blank" class="btn btn-success me-2 mb-1">Source</a>
              <a href="${
                meal.strYoutube || "#"
              }" target="_blank" class="btn btn-danger mb-1">YouTube</a>
            </div>
          </div>
        </div>
      </div>
    `;

    document.getElementById("backBtn").addEventListener("click", async () => {
      showLoader();
      const meals = await MealAPI.fetchMeals();
      this.displayMeals(meals);
       hideLoader();
    });
  }

  showError(message) {
    this.container.innerHTML = `<p class="text-danger">${message}</p>`;
  }

  async showAreas() {
      showLoader();
    const areas = await MealAPI.fetchAreas();
       hideLoader();
    if (!areas.length) return this.showError("Something went wrong in Areas!");

    this.container.innerHTML = "";
    areas.forEach((area) => {
      const areaDiv = document.createElement("div");
      areaDiv.classList.add(
        "col-sm-6",
        "col-md-4",
        "col-lg-3",
        "text-center",
        "mb-4"
      );
      areaDiv.innerHTML = `
        <div class="p-4 border rounded area-card cursor-pointer">
          <i class="fa-solid fa-house-laptop fa-3x mb-3"></i>
          <h4 class="fw-semibold">${area.strArea}</h4>
        </div>
      `;
      areaDiv.addEventListener("click", async () => {
        showLoader();
        const meals = await MealAPI.fetchMealsByArea(area.strArea);
        this.displayMeals(meals);
         hideLoader();
      });
      this.container.appendChild(areaDiv);
    });
  }

  async showCategories() {
      showLoader();
    const categories = await MealAPI.fetchCategories();
       hideLoader();
    if (!categories.length) return this.showError("Something went wrong in categories!");

    this.container.innerHTML = "";
    categories.forEach((cat) => {
      const catDiv = document.createElement("div");
      catDiv.classList.add("col-sm-6", "col-md-4", "col-lg-3", "mb-4");
      catDiv.innerHTML = `
        <div class="card h-100 category-card cursor-pointer">
          <img src="${cat.strCategoryThumb}" class="card-img-top" alt="${
        cat.strCategory
      }">
          <div class="card-overlay text-center p-2">
            <h4 class="mb-1 fw-semibold">${cat.strCategory}</h4>
            <p class="mb-0 fw-lighter">${cat.strCategoryDescription.substring(
              0,
              60
            )}...</p>
          </div>
        </div>
      `;
      catDiv.addEventListener("click", async () => {
        showLoader();
        const meals = await MealAPI.fetchMealsByCategory(cat.strCategory);
        this.displayMeals(meals);
         hideLoader();
      });


      catDiv.querySelector(".card-overlay").style.bottom = "-100%";
      catDiv.addEventListener("mouseenter", () => {
        catDiv.querySelector(".card-overlay").style.bottom = "0";
      });
      catDiv.addEventListener("mouseleave", () => {
        catDiv.querySelector(".card-overlay").style.bottom = "-100%";
      });

      this.container.appendChild(catDiv);
    });
  }

  async showIngredients(limit = 20) {
      showLoader();
    const ingredients = await MealAPI.fetchIngredients();
       hideLoader();
    if (!ingredients.length) return this.showError("Something Wrong in Ingredients!");

    this.container.innerHTML = "";
    ingredients.slice(0, limit).forEach((item) => {
      const div = document.createElement("div");
      div.classList.add("col-md-3", "text-white");
      div.innerHTML = `
        <div class="ingredient-card text-center p-3 rounded-3 cursor-pointer">
          <i class="fa-solid fa-drumstick-bite fa-3x mb-3"></i>
          <h5>${item.strIngredient}</h5>
          <p class="small">${
            item.strDescription?.split(" ").slice(0, 15).join(" ") || ""
          }</p>
        </div>
      `;
      div.addEventListener("click", async () => {
        showLoader();
        const meals = await MealAPI.fetchMealsByIngredient(item.strIngredient);
        this.displayMeals(meals);
         hideLoader();
      });
      this.container.appendChild(div);
    });
  }

  async searchByName(name) {
      showLoader();
    const meals = await MealAPI.searchByName(name);
       hideLoader();
    this.displayMeals(meals);
  }

  async searchByLetter(letter) {
    showLoader();
    const meals = await MealAPI.searchByLetter(letter);
    this.displayMeals(meals);
     hideLoader();
  }


  displayMealsInContainer(meals, container) {
    container.innerHTML = "";
    meals.forEach((meal) => {
      const mealDiv = document.createElement("div");
      mealDiv.classList.add("col-sm-6", "col-md-4", "col-lg-3", "mb-4");
      mealDiv.innerHTML = `
      <div class="card h-100">
        <img src="${meal.strMealThumb}" class="card-img-top" alt="${meal.strMeal}">
        <div class="card-overlay fs-5">${meal.strMeal}</div>
      </div>
    `;
      container.appendChild(mealDiv);

      mealDiv.querySelector(".card").addEventListener("click", () => {
        this.showMealDetails(meal.idMeal);
      });
    });
  }
}
