import React from "react";
import { Button } from "../ui/button";
import { Eye } from "lucide-react";
import { useGetProductsQuery } from "@/services/api/productApiSlice";
import { ProductCard } from "..";

const FeaturesProduct = () => {
  const { data } = useGetProductsQuery();
  console.log("data: ", data);

  return (
    <section>
      <div>
        <article className="flex items-center justify-between">
          <h1 className="sub-header text-gray-500">Feature Products</h1>

          <div className="flex gap-2">
            <Button
              variant="outline"
              className="border border-violet-500 text-violet-500 flex items-center gap-2"
            >
              <Eye size={24} className="" />
              <span>View All</span>
            </Button>
          </div>
        </article>
      </div>

      <div className="px-6 py-4 flex flex-wrap gap-4">
        {data?.data?.products?.map((product) => (
          <ProductCard
            key={product._id}
            id={product._id}
            name={product.name}
            price={product.price}
            images={product.images}
            {...product}
            isNew={false}
            discount={false}
          />
        ))}
      </div>
    </section>
  );
};

export default FeaturesProduct;
