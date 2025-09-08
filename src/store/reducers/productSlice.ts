import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";
import { productService } from "../../services/productService";
import { Product } from "../../utils/types";
import { ProductState } from "./productTypes";

const initialState: ProductState = {
  items: [],
  loading: false,
  error: null,
  search: "",
};

export const fetchProducts = createAsyncThunk("products/fetch", async () => {
  return await productService.fetchProducts();
});

export const addProduct = createAsyncThunk(
  "products/add",
  async (product: Omit<Product, "id">) => {
    return await productService.addProduct(product);
  }
);

export const updateProduct = createAsyncThunk(
  "products/update",
  async (product: Product) => {
    return await productService.updateProduct(product.id, product);
  }
);

export const deleteProduct = createAsyncThunk(
  "products/delete",
  async (id: number) => {
    await productService.deleteProduct(id);
    return id;
  }
);

const productSlice = createSlice({
  name: "products",
  initialState,
  reducers: {
    setSearch: (state, action: PayloadAction<string>) => {
      state.search = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      // 📦 fetch
      .addCase(fetchProducts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "Failed to load";
      })

      // ➕ add
      .addCase(addProduct.fulfilled, (state, action) => {
        state.items.unshift(action.payload);
      })

      // ✏️ update
      .addCase(updateProduct.fulfilled, (state, action) => {
        state.items = state.items.map((p) =>
          p.id === action.payload.id ? action.payload : p
        );
      })

      // ❌ delete
      .addCase(deleteProduct.fulfilled, (state, action) => {
        state.items = state.items.filter((p) => p.id !== action.payload);
      });
  },
});

export const { setSearch } = productSlice.actions;
export default productSlice.reducer;
