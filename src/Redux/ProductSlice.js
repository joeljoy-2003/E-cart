import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

export const fetchAllProducts = createAsyncThunk("products/fetchAllProducts", async () => {
    const result = await axios.get("https://dummyjson.com/products")
    //console.log(result.data.products);
    sessionStorage.setItem("allProducts", JSON.stringify(result.data.products))
    return result.data.products

})

const productSlice = createSlice({
    name: "products",
    initialState: {
        allProducts: [],
        dummyAllProducts: [],
        loading: true,
        error: ""
    },
    reducers: {

        //synchronous action / function
        searchProduct: (state, action) => {
            state.allProducts = state.dummyAllProducts?.filter(product => product?.title.toLowerCase().includes(action.payload.toLowerCase()))
        }
    },
    extraReducers: (builder) => {
        builder.addCase(fetchAllProducts.pending, (state, action) => {
            state.loading = true
            state.allProducts = []
            state.dummyAllProducts = []
            state.error = ""

        }),
            builder.addCase(fetchAllProducts.fulfilled, (state, action) => {
                state.loading = false
                state.allProducts = action.payload
                state.dummyAllProducts = action.payload
                state.error = ""

            }),
            builder.addCase(fetchAllProducts.rejected, (state, action) => {
                state.loading = false
                state.allProducts = []
                state.dummyAllProducts = []
                state.error = "API CALL FAILED SUCCESSFULLY"

            })
    }
})

export const { searchProduct } = productSlice.actions
export default productSlice.reducer
