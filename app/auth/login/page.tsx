import Link from "next/link";

import AuthFormHeader from "../_components/AuthFormHeader";
import LoginForm from "./_components/LoginForm";

const Login = () => {
  return (
    <>
      <AuthFormHeader
        title="Login"
        subtitle="Welcome back! Please login to your account"
      />
      <LoginForm />
      <p className="mt-6 text-center text-sm text-muted-foreground">
        Don&apos;t have an account?{" "}
        <Link
          className="font-semibold text-primary underline-offset-4 hover:underline"
          href="/auth/signup"
        >
          Signup
        </Link>
      </p>
      <Link
        className="mx-auto mt-3 block w-fit rounded text-sm font-medium text-muted-foreground underline-offset-4 hover:text-primary hover:underline"
        href="/auth/forgot-password"
      >
        Forgot password?
      </Link>
    </>
  );
};

export default Login;
