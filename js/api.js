// api.js
export class MealAPI {
  static async fetchMeals() {
    try {
      const res = await fetch(
        "https://www.themealdb.com/api/json/v1/1/search.php?s="
      );
      const data = await res.json();
      return data.meals || [];
    } catch (err) {
      console.error(err);
      return [];
    }
  }

  static async fetchMealById(id) {
    try {
      const res = await fetch(
        `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`
      );
      const data = await res.json();
      return data.meals[0];
    } catch (err) {
      console.error(err);
      return null;
    }
  }

  static async fetchAreas() {
    try {
      const res = await fetch(
        "https://www.themealdb.com/api/json/v1/1/list.php?a=list"
      );
      const data = await res.json();
      return data.meals || [];
    } catch (err) {
      console.error(err);
      return [];
    }
  }

  static async fetchMealsByArea(areaName) {
    try {
      const res = await fetch(
        `https://www.themealdb.com/api/json/v1/1/filter.php?a=${areaName}`
      );
      const data = await res.json();
      return data.meals || [];
    } catch (err) {
      console.error(err);
      return [];
    }
  }

  static async fetchCategories() {
    try {
      const res = await fetch(
        "https://www.themealdb.com/api/json/v1/1/categories.php"
      );
      const data = await res.json();
      return data.categories || [];
    } catch (err) {
      console.error(err);
      return [];
    }
  }

  static async fetchMealsByCategory(categoryName) {
    try {
      const res = await fetch(
        `https://www.themealdb.com/api/json/v1/1/filter.php?c=${categoryName}`
      );
      const data = await res.json();
      return data.meals || [];
    } catch (err) {
      console.error(err);
      return [];
    }
  }

  static async fetchIngredients() {
    try {
      const res = await fetch(
        "https://www.themealdb.com/api/json/v1/1/list.php?i=list"
      );
      const data = await res.json();
      return data.meals || [];
    } catch (err) {
      console.error(err);
      return [];
    }
  }

  static async fetchMealsByIngredient(ingredient) {
    try {
      const res = await fetch(
        `https://www.themealdb.com/api/json/v1/1/filter.php?i=${ingredient}`
      );
      const data = await res.json();
      return data.meals || [];
    } catch (err) {
      console.error(err);
      return [];
    }
  }

  static async searchByName(name) {
    try {
      const res = await fetch(
        `https://www.themealdb.com/api/json/v1/1/search.php?s=${name}`
      );
      const data = await res.json();
      return data.meals || [];
    } catch (err) {
      console.error(err);
      return [];
    }
  }

  static async searchByLetter(letter) {
    try {
      const res = await fetch(
        `https://www.themealdb.com/api/json/v1/1/search.php?f=${letter}`
      );
      const data = await res.json();
      return data.meals || [];
    } catch (err) {
      console.error(err);
      return [];
    }
  }
}
