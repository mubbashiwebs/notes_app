import { configureStore } from "@reduxjs/toolkit";
import userReducer from "./userSlices";
import noteReducer from "./noteSlice";
const store = configureStore({
    reducer :{
        user:userReducer,
        notes: noteReducer
    }
})
export default store