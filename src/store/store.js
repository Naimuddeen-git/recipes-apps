import { configureStore } from "@reduxjs/toolkit";
import recipesReducer from "../slice/recipesSlice";

export const store = configureStore({
  reducer: { recipes: recipesReducer },
});