import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

const API_URL = import.meta.env.VITE_API_URL;

export const apiCore = createApi({
  reducerPath: "apiCore", // add a reducer to redux store
  baseQuery: fetchBaseQuery({
    baseUrl: `${API_URL}`,

    prepareHeaders: (headers, { getState }) => {
      // 1. access the auth token from the state
      let token = getState().auth.token;

      if (token) {
        // injecting
        headers.set("Authorization", `Bearer ${token}`);
      }

      return headers;
    },
  }),

  tagTypes: ["Orders", "Product", "Coupan"],
  endpoints: () => ({}),
});
