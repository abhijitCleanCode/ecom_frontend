import { apiCore } from "./apiCore";

export const orderApiSlice = apiCore.injectEndpoints({
  endpoints: (builder) => ({
    createOrder: builder.mutation({
      query: (data) => ({
        url: "/api/v1/order/create",
        method: "POST",
        body: { ...data },
      }),

      invalidatesTags: ["Order"],
    }),

    getOrderGeneric: builder.query({
      query: ({userId = "", productId = ""} = {}) => ({
        url: "/api/v1/order",
        params: { userId, productId },
        method: "GET",
      }),

      providesTags: ["Order"],
    }),
  }),
});

export const { useCreateOrderMutation, useGetOrderGenericQuery } =
  orderApiSlice;
