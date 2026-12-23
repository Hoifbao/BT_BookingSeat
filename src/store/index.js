import { configureStore } from "@reduxjs/toolkit";
import bookingSeatSlice from "../booking-seat/slice";

export const store = configureStore({
    reducer: {
        bookingSeatSlice,
    },
});