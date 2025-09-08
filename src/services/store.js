import { configureStore } from "@reduxjs/toolkit";
import { persistStore, persistReducer } from "redux-persist";
import storage from "redux-persist/lib/storage"; // defaults to localStorage

import { apiCore } from "./api/apiCore";

import sidebarReducer from "./state/sidebarSlice";
import authSlice from "./state/authSlice";

const persistConfig = {
  key: "ecom_sidebar", // key used for local storage
  storage,
};

const persistedSidebarReducer = persistReducer(persistConfig, sidebarReducer);

export const store = configureStore({
  reducer: {
    [apiCore.reducerPath]: apiCore.reducer, // it gives us the ability to access data in redux
    sidebar: persistedSidebarReducer,
    auth: authSlice,
  },

  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    }).concat(apiCore.middleware),
});

export const persistor = persistStore(store);
