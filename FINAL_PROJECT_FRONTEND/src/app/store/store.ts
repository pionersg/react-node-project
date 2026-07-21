import { configureStore } from "@reduxjs/toolkit";
import { usersReducer } from "../../entities/Categories/model/slice/usersSlice";

export const store = configureStore({
    reducer: {
        users: usersReducer
    }
})