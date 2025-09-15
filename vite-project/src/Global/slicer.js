import { createSlice } from "@reduxjs/toolkit"
const buySlicer = createSlice({
    name: "slice1",
    initialState: { count: 0 },
    reducers: {
        addItems: (state) => { state.count++ },
        removeItems: (state) => { state.count-- }
    }
})
export const {addItems,removeItems} = buySlicer.actions;
export default buySlicer.reducer;
