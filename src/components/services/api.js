import axios from "axios";

const API_KEY = "a7194cfbbbb8407f9ccaa508a3475549";
export const searchRecipes = (ingredients) => {
    return axios.get("https://api.spoonacular.com/recipes/findByIngredients", {
        params: {
            ingredients: ingredients,
            number: 10,
            apiKey: API_KEY,
        },
    });
};