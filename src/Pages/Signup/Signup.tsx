import { Input, Select, ListBox, Button, Spinner, Alert } from "@heroui/react";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { signUpSchema } from "../../schema/signup.schema";
import type { FormValues } from "../../Type/ath.type";
import { signUp } from "../../Services/Auth.service";
import { useState } from "react";
import axios from "axios";

export default function Signup() {
  const [errMgs, setErrMsg] = useState("");
  const [successMgs, setSuccessMsg] = useState("");
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },

    control,
  } = useForm<FormValues>({
    defaultValues: {
      name: "",
      username: "",
      email: "",
      dateOfBirth: "",
      gender: "male",
      password: "",
      rePassword: "",
    },
    mode: "onBlur",
    resolver: zodResolver(signUpSchema),
  });
  //console.log(handleSubmit());

  async function submitSignupForm(data: FormValues) {
    setSuccessMsg("");
    setErrMsg("");

    try {
      const response = await signUp(data);
      setSuccessMsg(response.message);
      console.log(response);
    } catch (error) {
      console.log(error);
      if (axios.isAxiosError(error)) setErrMsg(error.response?.data.message);
    }
  }

  return (
    <>
      <h1 className="font-extrabold my-3 text-2xl px-2">Create new account</h1>
      <p className="text-slate-400  text-sm px-2">Its qucik and easy.</p>

      {errMgs && (
        <Alert className="bg-red-100 text-red-300">
          <Alert.Indicator />
          <Alert.Content>
            <Alert.Description>{errMgs}</Alert.Description>
          </Alert.Content>
        </Alert>
      )}

      {successMgs && (
        <Alert className="bg-green-100 text-green-300">
          <Alert.Indicator />
          <Alert.Content>
            <Alert.Description>{successMgs}</Alert.Description>
          </Alert.Content>
        </Alert>
      )}

      <form action="" className="px-2" onSubmit={handleSubmit(submitSignupForm)}>
        <div className="py-2">
          <Input {...register("name")} type="text" className="p-3" fullWidth placeholder="Full Name" aria-label="name" />
          {errors.name && (
            <div className="ps-3 bg-red-100 text-red-400 rounded p-1 my-1 ">
              <p>{errors.name?.message}</p>
            </div>
          )}
        </div>
        <div className="pt-2">
          <Input {...register("username")} type="text" className="p-3" fullWidth placeholder="User Name" aria-label="username" />
          {errors.username && (
            <div className="ps-3 bg-red-100 text-red-400 rounded p-1 my-1 ">
              <p>{errors.username?.message}</p>
            </div>
          )}
        </div>
        <div className="pt-2">
          <Input {...register("email")} type="email" className="p-3" fullWidth placeholder="Email Address" aria-label="email" />
          {errors.email && (
            <div className="ps-3 bg-red-100 text-red-400 rounded p-1 my-1 ">
              <p>{errors.email?.message}</p>
            </div>
          )}
        </div>
        <Controller
          name="gender"
          control={control}
          render={({ field }) => {
            return (
              <div className=" pt-2">
                <Select {...field} className="w-full " placeholder="Select Gender" variant="primary" aria-label="gender">
                  <Select.Trigger>
                    <Select.Value />

                    <Select.Indicator />
                  </Select.Trigger>
                  <Select.Popover>
                    <ListBox className="p-3">
                      <ListBox.Item id="male" textValue="male">
                        Male
                        <ListBox.ItemIndicator />
                      </ListBox.Item>
                      <ListBox.Item id="female" textValue="female">
                        Female
                        <ListBox.ItemIndicator />
                      </ListBox.Item>
                    </ListBox>
                  </Select.Popover>
                </Select>
              </div>
            );
          }}
        />

        <div className="pt-2">
          <Input {...register("dateOfBirth")} className="p-3" type="date" fullWidth placeholder="" aria-label="dateOfBirth" />
          {errors.dateOfBirth && (
            <div className=" ps-3 bg-red-100 text-red-400 rounded p-1 my-1 ">
              <p>{errors.dateOfBirth?.message}</p>
            </div>
          )}
        </div>
        <div className="pt-2">
          <Input className="p-3" {...register("password")} type="password" fullWidth placeholder="Password" aria-label="Password" />
          {errors.password && (
            <div className="ps-3 bg-red-100 text-red-400 rounded p-1 my-1 ">
              <p>{errors.password?.message}</p>
            </div>
          )}
        </div>
        <div className="pt-2">
          <Input
            className="p-3"
            type="password"
            {...register("rePassword")}
            fullWidth
            placeholder="Confirm Password"
            aria-label="rePassword"
          />
          {errors.rePassword && (
            <div className="ps-3 bg-red-100 text-red-400 rounded p-1 my-1 ">
              <p>{errors.rePassword?.message}</p>
            </div>
          )}
        </div>
        <div className="py-2">
          <Button type="submit" className="bg-main w-full py-3">
            {isSubmitting ? (
              <div className="flex items-center ">
                <Spinner className="text-white" />
                <span className="ps-3">Loading...</span>
              </div>
            ) : (
              <span> Create New Account</span>
            )}
          </Button>
        </div>
      </form>
    </>
  );
}
