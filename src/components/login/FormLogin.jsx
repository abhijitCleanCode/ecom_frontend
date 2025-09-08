import React from "react";
import { Form } from "../ui/form";
import { useForm } from "react-hook-form";
import { Key, Mail } from "lucide-react";
import { FormFieldType } from "@/lib/helpers";
import { CustomFormField, SubmitButton } from "..";
import { useLoginMutation } from "@/services/api/authApiSlice";
import { useDispatch } from "react-redux";
import { setCredentials } from "@/services/state/authSlice";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";

const loginSchema = yup.object({
  email: yup.string().required("Credential is required"),
  password: yup
    .string()
    .min(6, "Password must be at least 6 characters")
    .required("Password is required"),
});

const FormLogin = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const form = useForm({
    resolver: yupResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const [login, { isLoading: isLoadingLogin, error }] = useLoginMutation();
  const handleLogin = async function (data) {
    try {
      const response = await login(data).unwrap();

      console.log(
        "src :: components :: login :: FormSignIn :: handleLogin :: response: ",
        response
      );

      if (response.success) {
        dispatch(setCredentials({ ...response }));
        console.log("redirect");

        form.reset();

        // redirect to home
        navigate("/");
      }
    } catch (error) {
      console.log(
        "src :: components :: login :: FormSignIn :: handleLogin :: error: ",
        error
      );
      toast.error(error?.data?.message || "Login Failed");
    }
  };

  return (
    <div className="flex bg-white flex-col border border-light-100 md:max-w-[510px] rounded-[20px] py-10 px-6 w-full">
      <Form {...form}>
        <form
          onSubmit={form.handleSubmit((data) => handleLogin(data))}
          className="space-y-12 flex-1"
        >
          <div className="mb-12 space-y-4 text-left">
            <h1 className="text-black text-[32px] md:text-[36px] leading-[36px] font-bold">
              Let's get started! <span>👋</span>
            </h1>
            <p className="text-18-regular">
              Shop Smarter, Live Better.
            </p>
          </div>

          <CustomFormField
            control={form.control}
            fieldType={FormFieldType.INPUT}
            name="email"
            label="Email"
            placeholder="Email"
            IconComponent={Mail}
          />

          <CustomFormField
            control={form.control}
            fieldType={FormFieldType.INPUT}
            name="password"
            label="Password"
            placeholder="Password"
            type="password"
            IconComponent={Key}
          />

          <SubmitButton
            isLoading={isLoadingLogin}
            className="blue-gradient text-white w-full"
          >
            Get Started
          </SubmitButton>
        </form>
      </Form>
    </div>
  );
};

export default FormLogin;
