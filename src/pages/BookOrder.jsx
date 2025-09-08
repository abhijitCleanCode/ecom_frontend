import React, { useEffect, useState } from "react";
import {
  useCreateOrderMutation,
  useGetOrderGenericQuery,
} from "@/services/api/orderApiSlice";
import { useNavigate, useParams } from "react-router";
import { useGetProductsQuery } from "@/services/api/productApiSlice";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight, Handbag, Loader2 } from "lucide-react";
import { useGetCoupanQuery } from "@/services/api/coupanApiSlice";
import { useForm } from "react-hook-form";
import { CustomFormField } from "@/components";
import { FormFieldType } from "@/lib/helpers";
import { Form } from "@/components/ui/form";
import toast from "react-hot-toast";

const BookOrder = () => {
  const navigate = useNavigate();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const params = useParams();
  const { data, isLoading } = useGetProductsQuery(params.id);

  const nextImage = (e) => {
    e.stopPropagation();
    setCurrentImageIndex(
      (prev) => (prev + 1) % data?.data?.products[0].images.length
    );
  };

  const prevImage = (e) => {
    e.stopPropagation();
    setCurrentImageIndex(
      (prev) =>
        (prev - 1 + data?.data?.products[0].images.length) %
        data?.data?.products[0].images.length
    );
  };

  // get coupans according to user
  const { data: coupans, isLoading: isCoupanLoading } = useGetCoupanQuery();

  // define form
  const form = useForm({
    defaultValues: {
      total: data?.data?.products[0].price,
    },
  });

  // update total price when product data arrives
  useEffect(() => {
    if (data?.data?.products[0]?.price) {
      form.setValue("total", data.data.products[0].price);
    }
  }, [data, form]);

  const [createOrder, { isLoading: isLoadingOrder }] = useCreateOrderMutation();

  const handleCreateOrder = async (values) => {
    try {
      const product = data?.data?.products[0];
      if (!product?._id) {
        toast.error("No product found!");
        return;
      }

      const payload = {
        ...values,
        orderItems: product._id,
      };

      const response = await createOrder(payload).unwrap();

      console.log(response);

      if (response.success) {
        toast.success("Order Created Successfully!");
        navigate("/orders");
        form.reset();
      }
    } catch (error) {
      console.log(
        "src :: pages :: BookOrder :: handleCreateOrder :: error: ",
        error
      );
      toast.error(error?.data?.message || "Order Failed");
    }
  };

  return (
    <section className="sm:px-16 px-6 sm:py-16 py-10">
      <div className="flex items-center justify-between mb-16">
        <article className="flex items-center gap-4">
          <h1 className="header">Place Order</h1>
        </article>
      </div>

      {/* Main Content */}
      <div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* left column */}
          <div className="">
            <motion.img
              // key={data?.data?.product._id}
              src={data?.data?.products[0].images[currentImageIndex]}
              alt="product"
              className="w-full h-full object-cover"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
            />

            {/* navigation arrows */}
            <div className="flex items-center justify-end gap-2 p-2">
              <Button
                variant="secondary"
                size="icon"
                className="border-2 border-rose-500 h-8 w-8 rounded-full bg-background/80 backdrop-blur-sm shadow-sm"
                onClick={prevImage}
              >
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <Button
                variant="secondary"
                size="icon"
                className="border-2 border-rose-500 h-8 w-8 rounded-full bg-background/80 backdrop-blur-sm shadow-sm"
                onClick={nextImage}
              >
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* right column */}
          <div className="flex flex-col justify-start">
            <div className="flex flex-wrap">
              <div className="flex flex-col space-y-2">
                <article className="">
                  <h2 className="sub-header">Available Coupons</h2>
                </article>

                <div className="flex flex-wrap gap-4 w-full">
                  {coupans?.data?.coupans.map((coupan) => (
                    <div key={coupan._id} className="border border-gray-500 p-2 rounded-md">
                      <p>Code: {coupan.code}</p>
                      <p>Available Discount: {coupan.discount}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* order form */}
            <div className="mt-4">
              <article className="flex flex-col space-y-2">
                <h2 className="sub-header">Order</h2>
              </article>

              <Form {...form}>
                <form
                  onSubmit={form.handleSubmit((data) =>
                    handleCreateOrder(data)
                  )}
                  className="space-y-12 flex-1"
                >
                  <CustomFormField
                    control={form.control}
                    fieldType={FormFieldType.INPUT}
                    name="orderQuantity"
                    label="Quantity"
                    placeholder="Enter Quantity"
                    IconComponent={Handbag}
                  />
                  <CustomFormField
                    control={form.control}
                    fieldType={FormFieldType.INPUT}
                    name="total"
                    label="Listing Price"
                    placeholder=""
                    IconComponent={Handbag}
                  />

                  <CustomFormField
                    control={form.control}
                    fieldType={FormFieldType.INPUT}
                    name="appliedCoupans"
                    label="Applied Coupans"
                    placeholder="Enter Coupans"
                    IconComponent={Handbag}
                  />

                  <CustomFormField
                    control={form.control}
                    fieldType={FormFieldType.INPUT}
                    name="paymentMethod"
                    label="Payment Method"
                    placeholder="cod/online"
                    IconComponent={Handbag}
                  />

                  <button
                    type="submit"
                    className="px-4 py-2 bg-blue-500 text-white rounded-md"
                  >
                    {isLoadingOrder ? (
                      <Loader2 className="animate-spin" />
                    ) : (
                      <span>Place Order</span>
                    )}
                  </button>
                </form>
              </Form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BookOrder;
