import { configureStore } from "@reduxjs/toolkit";
import authReducer from '../store/slices/authSlice'
import farmerReducer from '../store/slices/farmerSlice'
import productReducer from '../store/slices/productSlice'
import categoryReducer from '../store/slices/categorySlice'

export const store = configureStore({
    reducer: {
        auth: authReducer,
        farmer: farmerReducer,
        product: productReducer,
        category: categoryReducer
    }
    
})