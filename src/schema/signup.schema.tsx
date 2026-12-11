import * as z from "zod";

export const signUpSchema = z
  .object({
    name: z.string().nonempty("name is required").min(3, "name min length is 3").max(20, "name max length is 20"),
    username: z.string().nonempty("username is required").min(3, "username min length is 3").max(20, "username max length is 20"),
    email: z
      .string()
      .nonempty("email is required")
      .regex(/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Enter valid email"),
    dateOfBirth: z
      .string()
      .nonempty("date of birth is required")
      .refine((date) => {
        const currentYear = new Date().getFullYear();
        const selectedYear = new Date(date).getFullYear();
        const age = currentYear - selectedYear;
        return age >= 20;
      }, "User age should be greater than 20"),
    gender: z.enum(["male", "female"], "value must be male or female"),
    password: z
      .string()
      .nonempty("passowrd is required")
      .regex(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/, "Password is not valid"),

    rePassword: z.string().nonempty("passowrd is required"),
  })
  .refine(
    (data) => {
      return data.password === data.rePassword;
    },
    { path: ["rePassword"], message: "rePasswoed not match password" },
  );
