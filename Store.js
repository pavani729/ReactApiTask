import dataReducer from "./slice/DataSlice"
import { configureStore } from "@reduxjs/toolkit"

export const store = configureStore({
    reducer: {
        data: dataReducer
    }
})