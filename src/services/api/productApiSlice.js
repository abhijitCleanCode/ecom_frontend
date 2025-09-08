import { apiCore } from "./apiCore";

export const productApiSlice = apiCore.injectEndpoints({
    endpoints: (builder) => ({
        createProduct: builder.mutation({
            query: (data) => ({
                url: "/api/v1/product/create",
                method: "POST",
                body: data,
            }),

            invalidatesTags: ["Product"],
        }),

        getProducts: builder.query({
            query: (productId) => {
                return {
                    url: "/api/v1/product",
                    method: "GET",
                    params: { productId },
                };
            },

            providesTags: ["Product"],
        }),
    }),
});

export const { useCreateProductMutation, useGetProductsQuery } = productApiSlice;
