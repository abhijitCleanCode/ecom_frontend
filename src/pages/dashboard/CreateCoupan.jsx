import { CustomFormField } from "@/components";
import {
  SectionCardBody,
  SectionCardContainer,
  SectionCardHeader,
} from "@/components/SectionCardContainer";
import { Form } from "@/components/ui/form";
import { FormFieldType } from "@/lib/helpers";
import { useCreateCoupanMutation } from "@/services/api/coupanApiSlice";
import { Loader2 } from "lucide-react";
import React from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";

const CreateCoupan = () => {
  const form = useForm({});

  const [createCoupan, { isLoading }] = useCreateCoupanMutation();

  const handleCreatCoupan = async function (data) {
    try {
      const response = await createCoupan(data).unwrap();

      if (response?.success) {
        toast.success(response?.data?.message ?? "Coupan created successfully");
        form.reset();
      }
    } catch (error) {
      console.log(
        "src :: pages :: dashboard :: CreateCoupan :: handleCreatCoupan :: error: ",
        error
      );
      toast.error(error?.data?.message || "Failed to create coupan");
    }
  };

  return (
    <div className="sm:px-16 px-6 sm:py-16 py-10">
      <div className="flex items-center justify-between mb-4">
        <article className="flex items-center gap-4">
          <h2 className="header">Create Coupan</h2>
        </article>
      </div>

      <div>
        <Form {...form}>
          <form onSubmit={form.handleSubmit((data) => handleCreatCoupan(data))}>
            <div className="mb-8">
              <SectionCardContainer className="mt-4">
                <SectionCardHeader className="mb-8">
                  <h3 className="text-[20px] font-medium">Create Coupan</h3>
                </SectionCardHeader>
              </SectionCardContainer>

              <SectionCardBody className="px-6 py-4 flex flex-col gap-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <CustomFormField
                    control={form.control}
                    fieldType={FormFieldType.INPUT}
                    name="discount"
                    label="Discount"
                    placeholder="Enter coupan discount"
                  />
                  <CustomFormField
                    control={form.control}
                    fieldType={FormFieldType.INPUT}
                    name="minLoginCount"
                    label="Login Count"
                    placeholder="Enter min login required for discount"
                  />
                  <CustomFormField
                    control={form.control}
                    fieldType={FormFieldType.INPUT}
                    name="usageLimit"
                    label="Usage Limit"
                    placeholder="Enter coupan usage limit per user"
                  />
                  <CustomFormField
                    control={form.control}
                    fieldType={FormFieldType.TEXTAREA}
                    name="description"
                    label="Description"
                    placeholder="Enter coupan description (if any)"
                  />
                </div>
              </SectionCardBody>
            </div>

            <div className="flex justify-end">
              <button
                type="submit"
                className="px-4 py-2 rounded-md bg-blue-500 text-white flex items-center gap-2"
              >
                {isLoading ? (
                  <Loader2 className="animate-spin" />
                ) : (
                  <span>Create</span>
                )}
              </button>
            </div>
          </form>
        </Form>
      </div>
    </div>
  );
};

export default CreateCoupan;
