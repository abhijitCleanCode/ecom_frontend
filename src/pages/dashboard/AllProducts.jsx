import React, { Suspense, lazy } from "react";
import { box } from "@/assets";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";

import TableAllProduct from "@/components/allProducts/TableAllProducts";

import { useGetProductsQuery } from "@/services/api/productApiSlice";
import { useNavigate } from "react-router";

const AllProducts = () => {
  const navigate = useNavigate();

  const { data, isLoading, isSuccess, isError, error } = useGetProductsQuery();

  return (
    <div className="sm:px-16 px-6 sm:py-16 py-10">
      <div className="flex items-center justify-between mb-4">
        <article className="flex items-center gap-4">
          <span>
            <img
              src={box}
              alt="all products"
              className="w-12 h-12 object-contain"
            />
          </span>
          <h2 className="header">All Products</h2>
        </article>

        <Button className="bg-violet-500 text-white hover:bg-violet-600" onClick={() => navigate("/dashboard/create-product")}>
          <Plus color="#fff" size={24} /> Product
        </Button>
      </div>

      <TableAllProduct
        data={data}
        isLoading={isLoading}
        isSuccess={isSuccess}
        isError={isError}
        error={error}
      />
    </div>
  );
};

export default AllProducts;
