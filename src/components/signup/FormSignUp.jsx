import React from "react";
import { Form } from "../ui/form";
import { useForm } from "react-hook-form";
import { Key, Mail, Phone, User } from "lucide-react";
import { FormFieldType } from "@/lib/helpers";
import { CustomFormField, SubmitButton } from "..";
import { useSignupMutation } from "@/services/api/authApiSlice";
import { useDispatch } from "react-redux";
import { setCredentials } from "@/services/state/authSlice";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";

// ✅ Validation Schema
const signupSchema = yup.object({
  name: yup.string().required("Name is required"),
  email: yup.string().email("Invalid email").required("Email is required"),
  phone: yup.string().required("Phone number is required"),
  password: yup
    .string()
    .min(6, "Password must be at least 6 characters")
    .required("Password is required"),
});

const FormSignUp = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const form = useForm({
    resolver: yupResolver(signupSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      password: "",
    },
  });

  const [signup, { isLoading: isLoadingSignup }] = useSignupMutation();

  const handleSignup = async (data) => {
    try {
      const response = await signup(data).unwrap();

      console.log(
        "src :: components :: signup :: FormSignup :: handleSignup :: response: ",
        response
      );

      if (response.success) {
        dispatch(setCredentials({ ...response }));

        form.reset();

        toast.success("Signup successful!");
        // redirect to home
        navigate("/login");
      }
    } catch (error) {
      console.log(
        "src :: components :: signup :: FormSignup :: handleSignup :: error: ",
        error
      );
      toast.error(error?.data?.message || "Signup Failed");
    }
  };

  return (
    <div className="flex bg-white flex-col border border-light-100 md:max-w-[510px] rounded-[20px] py-10 px-6 w-full">
      <Form {...form}>
        <form
          onSubmit={form.handleSubmit((data) => handleSignup(data))}
          className="space-y-12 flex-1"
        >
          <div className="mb-12 space-y-4 text-left">
            <h1 className="text-black text-[32px] md:text-[36px] leading-[36px] font-bold">
              Create an account <span>🚀</span>
            </h1>
            <p className="text-18-regular">Join us and start your journey.</p>
          </div>

          {/* Full Name */}
          <CustomFormField
            control={form.control}
            fieldType={FormFieldType.INPUT}
            name="name"
            label="Full Name"
            placeholder="Enter your name"
            IconComponent={User}
          />

          {/* Email */}
          <CustomFormField
            control={form.control}
            fieldType={FormFieldType.INPUT}
            name="email"
            label="Email"
            placeholder="Enter your email"
            IconComponent={Mail}
          />

          {/* Phone */}
          <CustomFormField
            control={form.control}
            fieldType={FormFieldType.PHONE_INPUT}
            name="phone"
            label="Phone Number"
            placeholder="Enter your phone"
            IconComponent={Phone}
          />

          <CustomFormField
            control={form.control}
            fieldType={FormFieldType.TEXTAREA}
            name="address"
            label="Address"
            placeholder="Enter your address"
        />

          {/* Password */}
          <CustomFormField
            control={form.control}
            fieldType={FormFieldType.INPUT}
            name="password"
            label="Password"
            placeholder="Enter your password"
            type="password"
            IconComponent={Key}
          />

          <SubmitButton
            isLoading={isLoadingSignup}
            className="blue-gradient text-white w-full"
          >
            Sign Up
          </SubmitButton>
        </form>
      </Form>
    </div>
  );
};

export default FormSignUp;
