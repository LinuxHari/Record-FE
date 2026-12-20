import Link from "next/link";

import AuthFormHeader from "../_components/AuthFormHeader";
import SignupForm from "./_components/SignupForm";

const Signup = () => {
  return (
    <>
      <AuthFormHeader title="Signup" subtitle="Create a new account" />
      <SignupForm />
      <p className="mt-6 text-center text-sm text-muted-foreground">
        Already have an account?{" "}
        <Link
          className="font-semibold text-primary underline-offset-4 hover:underline"
          href="/auth/login"
        >
          Login
        </Link>
      </p>
    </>
  );
};

export default Signup;
