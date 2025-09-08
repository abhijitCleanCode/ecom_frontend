import { CustomFormField } from "@/components";
import {
  SectionCardBody,
  SectionCardContainer,
  SectionCardHeader,
} from "@/components/SectionCardContainer";
import SingleFileUpload from "@/components/SingleFileUpload";
import { Form } from "@/components/ui/form";
import { SelectItem } from "@/components/ui/select";
import { FormFieldType } from "@/lib/helpers";
import { useCreateProductMutation } from "@/services/api/productApiSlice";
import { Box, IndianRupee, Info, Loader2, Shirt } from "lucide-react";
import React from "react";
import { Controller, useForm } from "react-hook-form";
import toast from "react-hot-toast";

const CreateProduct = () => {
  const form = useForm({});

  const [createProduct, { isLoading }] = useCreateProductMutation();
  const handleCreateProduct = async function (data) {
    try {
      const formData = new FormData();

      for (const [key, value] of Object.entries(data)) {
        formData.append(key, value);
      }

      const response = await createProduct(formData).unwrap();

      if (response?.success) {
        toast.success(response?.data?.message ?? "Product created successfully");
        form.reset();
      }

    } catch (error) {
      console.log("src :: pages :: dashboard :: CreateProduct :: handleCreateProduct :: error: ", error);
      toast.error(error?.data?.message || "Failed to create product");
    }
  };

  return (
    <div className="sm:px-16 px-6 sm:py-16 py-10">
      <div className="flex items-center justify-between mb-4">
        <article className="flex items-center gap-4">
          <h2 className="header">Create Product</h2>
        </article>
      </div>

      <div>
        <Form {...form}>
          <form onSubmit={form.handleSubmit((data) => handleCreateProduct(data))}>
            <div className="mb-8">
              <SectionCardContainer className="mt-4">
                <SectionCardHeader>
                  <article className="flex items-center gap-2">
                    <Info />
                    <h2 className="text-16-semibold">Product Details</h2>
                  </article>
                </SectionCardHeader>

                <SectionCardBody className="md:px-6 md:py-4 flex flex-col gap-4">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <CustomFormField
                      control={form.control}
                      fieldType={FormFieldType.INPUT}
                      name="name"
                      label="Name"
                      placeholder="Enter product name"
                      IconComponent={Shirt}
                    />
                    <CustomFormField
                      control={form.control}
                      fieldType={FormFieldType.INPUT}
                      name="price"
                      label="Price"
                      placeholder="Enter product price"
                      IconComponent={IndianRupee}
                    />
                    <CustomFormField
                      control={form.control}
                      fieldType={FormFieldType.INPUT}
                      name="stock"
                      label="Stock"
                      placeholder="Enter product stock"
                      IconComponent={Box}
                    />
                    <CustomFormField
                      control={form.control}
                      fieldType={FormFieldType.SELECT}
                      name="category"
                      label="Category"
                      placeholder="Select category"
                    >
                      {["food", "clothing", "electronics"].map((category) => (
                        <SelectItem
                          className="capitalize"
                          key={category}
                          value={category}
                        >
                          {category}
                        </SelectItem>
                      ))}
                    </CustomFormField>
                    </div>
                    <SingleFileUpload
                      control={form.control}
                      name="image"
                      label="Product Image"
                    />
                </SectionCardBody>
              </SectionCardContainer>
            </div>

            <div className="flex justify-end">
              <button
                type="submit"
                className="px-4 py-2 rounded-md bg-blue-500 text-white flex items-center gap-2"
              >
                {isLoading ? <Loader2 className="animate-spin" /> : <span>Create</span> }
              </button>
            </div>
          </form>
        </Form>
      </div>
    </div>
  );
};

export default CreateProduct;
