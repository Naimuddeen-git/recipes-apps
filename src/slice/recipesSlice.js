import { createSlice, createAsyncThunk, nanoid } from "@reduxjs/toolkit";

export const fetchRecipes = createAsyncThunk(
  "recipes/fetch",
  async () => {
    const res = await fetch("https://dummyjson.com/recipes");
    if (!res.ok) throw new Error(`Request failed (${res.status})`);
    const data = await res.json();
    return data.recipes;
  },
  {
    condition: (_, { getState }) => {
      const { status } = getState().recipes;
      return status === "idle" || status === "failed";
    },
  }
);

const recipesSlice = createSlice({
  name: "recipes",
  initialState: { items: [], status: "idle", error: null },
  reducers: {
    addRecipe: {
      reducer: (state, action) => {
        state.items.unshift(action.payload);
      },
      prepare: (recipe) => ({ payload: { ...recipe, id: nanoid() } }),
    },
    updateRecipe: (state, action) => {
      const index = state.items.findIndex((r) => r.id === action.payload.id);
      if (index !== -1) {
        state.items[index] = { ...state.items[index], ...action.payload };
      }
    },
    deleteRecipe: (state, action) => {
      state.items = state.items.filter((r) => r.id !== action.payload);
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchRecipes.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(fetchRecipes.fulfilled, (state, action) => {
        state.status = "succeeded";
        
        state.items = [...state.items, ...action.payload];
      })
      .addCase(fetchRecipes.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message;
      });
  },
});

export const { addRecipe, updateRecipe, deleteRecipe } = recipesSlice.actions;
export default recipesSlice.reducer;