"use client";

import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import {
  passwordSchema,
  usernameSchema,
  emailSchema,
} from "@/app/(auth)/_schema";
import { FormInput } from "@/components/ui/form";
import { Button } from "@/components/ui/button";
import { signup } from "@/app/(auth)/api";

const signupSchema = z
  .object({
    username: usernameSchema,
    email: emailSchema,
    password: passwordSchema,
    confirm_password: z
      .string()
      .min(1, { error: "Confirm password is required" }),
  })
  .refine((data) => {
    console.log("data.password", data.password, "data.confirm_password", data.confirm_password);
    return data.password === data.confirm_password;
  }, {
    error: "Passwords don't match",
    path: ["confirm_password"],
  });

export type SignupFormData = z.infer<typeof signupSchema>;

const SignupForm = () => {
  const form = useForm<SignupFormData>({
    resolver: zodResolver(signupSchema),
    defaultValues: {
      username: "",
      email: "",
      password: "",
      confirm_password: "",
    },
  });

  const router = useRouter();

  const onSubmit = async (data: SignupFormData) => {
    const { success } = await signup(data);

    if (success) {
      form.reset();
      router.push("/login");
    }
  };

  return (
    <form
      onSubmit={form.handleSubmit(onSubmit)}
      className="flex flex-col gap-4 w-full"
      noValidate
    >
      <FormInput
        name="username"
        label="Username"
        placeholder="Enter your username"
        control={form.control}
        id="username"
        required
      />
      <FormInput
        name="email"
        label="Email"
        placeholder="Enter your email"
        control={form.control}
        id="email"
        required
        type="email"
      />
      <FormInput
        name="password"
        label="Password"
        placeholder="Enter your password"
        control={form.control}
        id="password"
        required
        type="password"
      />
      <FormInput
        name="confirm_password"
        label="Confirm Password"
        placeholder="Confirm your password"
        control={form.control}
        id="confirm_password"
        required
        type="password"
      />
      <Button type="submit" disabled={form.formState.isSubmitting} className="button bg-primary font-semibold">
        {form.formState.isSubmitting ? "Signing up..." : "Sign Up"}
      </Button>
    </form>
  );
};

export default SignupForm;
