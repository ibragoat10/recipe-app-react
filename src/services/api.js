import axios from 'axios';

const API_URL = 'http://localhost:3000/recipes';

// Récupérer toutes les recettes
export const getRecipes = () => axios.get(API_URL);

// Récupérer une seule recette par son ID
export const getRecipe = (id) => axios.get(`${API_URL}/${id}`);

// Créer une nouvelle recette
export const createRecipe = (recipe) => axios.post(API_URL, recipe);

// Modifier une recette existante
export const updateRecipe = (id, recipe) => axios.put(`${API_URL}/${id}`, recipe);

// Supprimer une recette
export const deleteRecipe = (id) => axios.delete(`${API_URL}/${id}`);