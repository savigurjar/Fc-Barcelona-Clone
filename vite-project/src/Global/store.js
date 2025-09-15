import { configureStore } from "@reduxjs/toolkit";
import firstSlice from "../Global/slicer"
const store = configureStore({
    reducer:{
        slice1:firstSlice
    }
})
export default store;