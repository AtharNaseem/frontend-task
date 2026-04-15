"use client";

import { Formik, Form, Field, ErrorMessage, FormikHelpers, useFormikContext } from "formik";
import { useState } from "react";
import toast from "react-hot-toast";
import * as Yup from "yup";

// ✅ Types
type FormValues = {
  fullName: string;
  email: string;
  phone: string;
  password: string;
};
const validationSchema = Yup.object({
  fullName: Yup.string()
    .trim()
    .min(3, "Full Name must be at least 3 characters")
    .max(50, "Full Name must not exceed 50 characters")
    .matches(/^[a-zA-Z\s]+$/, "Only alphabets are allowed")
    .required("Full Name is required"),

  email: Yup.string()
    .trim()
    .email("Invalid email format")
    .matches(
      /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/,
      "Email must be a valid domain (e.g. example@gmail.com)"
    )
    .required("Email is required"),

  phone: Yup.string()
    .trim()
    .required("Phone number is required"),

  password: Yup.string()
    .min(8, "Password must be at least 8 characters")
    .max(20, "Password must not exceed 20 characters")
    .matches(/[A-Z]/, "At least one uppercase letter required")
    .matches(/[a-z]/, "At least one lowercase letter required")
    .matches(/[0-9]/, "At least one number required")
    .matches(/[@$!%*?&]/, "At least one special character required")
    .matches(
      /^[A-Za-z0-9@$!%*?&]+$/,
      "No spaces or invalid characters allowed"
    )
    .required("Password is required"),
});
export default function UserForm({setOpenModal}: {setOpenModal: React.Dispatch<React.SetStateAction<boolean>>}) {
    const [showPassword, setShowPassword] = useState(false);

  // ✅ Initial Values (typed)
  const initialValues: FormValues = {
    fullName: "",
    email: "",
    phone: "",
    password: "",
  };

  return (
      <Formik<FormValues>
        initialValues={initialValues}
        validationSchema={validationSchema}
        onSubmit={async (
  values: FormValues,
  { resetForm, setSubmitting }: FormikHelpers<FormValues>
) => {
  console.log(values);

  // simulate API delay
  await new Promise((res) => setTimeout(res, 2000));

  toast.success("Form submitted successfully ");

  resetForm();
  setSubmitting(false);
setTimeout(() => {
     setOpenModal(false)
  }, 1000);}}
      >
  {({ errors, touched, isValid, dirty ,isSubmitting }) => (
          <Form className="w-full max-w-md bg-[#0d0d0d] border border-white/10 rounded-2xl p-6 space-y-5">
            <h2 className="text-xl font-semibold text-white text-center">
              User Registration
            </h2>

            {/* Full Name */}
            <div>
              <label className="text-sm text-gray-300">Full Name {" "}
      {errors.fullName && touched.fullName && (
        <span className="text-red-500">*</span>
      )}</label>
              <Field
                name="fullName"
                type="text"
                className="w-full mt-1 rounded-xl border border-white/10 bg-black px-4 py-3 text-sm text-white outline-none focus:border-[#f89521]"
              />
              <ErrorMessage
                name="fullName"
                component="p"
                className="text-red-400 text-xs mt-1"
              />
            </div>

            {/* Email */}
            <div>
              <label className="text-sm text-gray-300">Email {" "}
      {errors.email && touched.email && (
        <span className="text-red-500">*</span>
      )} </label>
              <Field
                name="email"
                type="email"
                className="w-full mt-1 rounded-xl border border-white/10 bg-black px-4 py-3 text-sm text-white outline-none focus:border-[#f89521]"
              />
              <ErrorMessage
                name="email"
                component="p"
                className="text-red-400 text-xs mt-1"
              />
            </div>

            {/* Phone */}
            <div>
              <label className="text-sm text-gray-300">Phone Number {" "}
      {errors.phone && touched.phone && (
        <span className="text-red-500">*</span>
      )}</label>
              <Field
                name="phone"
  type="number"
                className="w-full mt-1 rounded-xl border border-white/10 bg-black px-4 py-3 text-sm text-white outline-none focus:border-[#f89521]"
              />
              <ErrorMessage
                name="phone"
                component="p"
                className="text-red-400 text-xs mt-1"
              />
            </div>

            {/* Password */}
           <div>
  <label className="text-sm text-gray-300">Password {" "}
      {errors.password && touched.password && (
        <span className="text-red-500">*</span>
      )}</label>

  <div className="relative mt-1">
    <Field
      name="password"
      type={showPassword ? "text" : "password"}
      className="w-full rounded-xl border border-white/10 bg-black px-4 py-3 pr-12 text-sm text-white outline-none focus:border-[#f89521]"
    />

    {/* 👁️ SVG Toggle */}
    <button
      type="button"
      onClick={() => setShowPassword((prev) => !prev)}
      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white"
    >
      {showPassword ? (
        // 👁️ Eye OFF (Hidden)
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="w-5 h-5"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path d="M3 3l18 18" />
          <path d="M10.58 10.58A2 2 0 0012 14a2 2 0 001.42-.58" />
          <path d="M9.88 4.24A9.77 9.77 0 0112 4c5 0 9 5 9 8a13.37 13.37 0 01-1.67 2.68" />
          <path d="M6.1 6.1A13.36 13.36 0 003 12c0 3 4 8 9 8a9.77 9.77 0 003.76-.72" />
        </svg>
      ) : (
        // 👁️ Eye ON (Visible)
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="w-5 h-5"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
          <circle cx="12" cy="12" r="3" />
        </svg>
      )}
    </button>
  </div>

  <ErrorMessage
    name="password"
    component="p"
    className="text-red-400 text-xs mt-1"
  />
</div>

            {/* Submit */}
         <button
  type="submit"
  disabled={!(isValid && dirty) || isSubmitting}
  className={`w-full py-3 rounded-xl font-semibold transition flex items-center justify-center gap-2 ${
    isValid && dirty
      ? "bg-[#f89521] text-black hover:bg-[#ffab43]"
      : "bg-gray-700 text-gray-400 cursor-not-allowed"
  }`}
>
  {isSubmitting ? (
    <>
      {/* 🔄 Spinner */}
      <svg
        className="w-5 h-5 animate-spin"
        viewBox="0 0 24 24"
        fill="none"
      >
        <circle
          className="opacity-25"
          cx="12"
          cy="12"
          r="10"
          stroke="currentColor"
          strokeWidth="4"
        />
        <path
          className="opacity-75"
          fill="currentColor"
          d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
        />
      </svg>

      Submitting...
    </>
  ) : (
    "Submit"
  )}
</button>
          </Form>
        )}
      </Formik>
  );
}