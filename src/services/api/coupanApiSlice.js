import { apiCore } from "./apiCore";

export const coupanApiSlice = apiCore.injectEndpoints({
    endpoints: (builder) => ({
        createCoupan: builder.mutation({
            query: (data) => ({
                url: "/api/v1/coupan/create",
                method: "POST",
                body: data,
            }),

            invalidatesTags: ["Coupan"],
        }),

        getCoupan: builder.query({
            query: () => ({
                url: "/api/v1/coupan",
                method: "GET",
            }),

            providesTags: ["Coupan"],
        }),
    }),
});

export const { useCreateCoupanMutation, useGetCoupanQuery } = coupanApiSlice;
