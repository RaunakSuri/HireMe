import { configureStore } from "@reduxjs/toolkit";
import authSlice from "./authSlice.js"
import jobSlice from "./jobSlice.js";

const store = configureStore({
  reducer: {
    authSlice,
    jobSlice
  },
});

export default store;
