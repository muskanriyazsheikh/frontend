import * as yup from "yup";

export const nameSchema = yup.string()
  .min(20, "Name must be at least 20 characters")
  .max(60, "Name must be 60 characters or less")
  .required();

export const addressSchema = yup.string()
  .max(400, "Address must be 400 characters or less");

export const passwordSchema = yup.string()
  .min(8).max(16)
  .matches(/[A-Z]/, "Must include at least one uppercase letter")
  .matches(/[!@#$%^&*(),.?":{}|<>]/, "Must include at least one special character")
  .required();

export const emailSchema = yup.string().email().required();

export const signupSchema = yup.object().shape({
  name: nameSchema,
  email: emailSchema,
  address: addressSchema,
  password: passwordSchema,
});
