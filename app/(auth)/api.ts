import { isAxiosError } from "axios";
import api from "@/lib/axios";
import toast from "@/lib/toast";
import { LoginFormData } from "@/app/(auth)/login/_components/LoginForm";
import { SignupFormData } from "@/app/(auth)/signup/_components/SignupForm";
import { defaultApiErrorMessage } from "@/utils/api";

export const login = async (data: LoginFormData) => {
  try {
    const response = await api.post("/auth/login", data, {withCredentials: true});
    toast({
      title: "Login Successful",
      description: response.data.message,
      type: "success",
    });

    return { success: true };
  } catch (error: unknown) {
    if (isAxiosError(error)) {
      toast({
        title: "Login Failed",
        description: error.response?.data.data[0]?.issue || error.response?.data.message || defaultApiErrorMessage,
        type: "error",
      });
    } else {
      toast({
        title: "Login Failed",
        description: defaultApiErrorMessage,
        type: "error",
      });
    }
    return { success: false };
  }
};

export const signup = async (data: SignupFormData) => {
  try {
    const response = await api.post("/auth/register", data);
    toast({
      title: "Signup Successful",
      description: response.data.message,
      type: "success",
    });

    return { success: true };
  } catch (error: unknown) {
    if (isAxiosError(error)) {
      toast({
        title: "Signup Failed",
        description: error.response?.data.data[0]?.issue || error.response?.data.message || defaultApiErrorMessage,
        type: "error",
      });
    } else {
      toast({
        title: "Signup Failed",
        description: defaultApiErrorMessage,
        type: "error",
      });
    }
    return { success: false };
  }
};

export const logout = async () => {
  try {
    const response = await api.post(
      "/auth/logout",
      {},
      { withCredentials: true },
    );
    toast({
      title: "Logout Successful",
      description: response.data.message,
      type: "success",
    });

    return { success: true };
  } catch (error: unknown) {
    if (isAxiosError(error)) {
      toast({
        title: "Logout Failed",
        description: error.response?.data.data[0]?.issue || error.response?.data.message || defaultApiErrorMessage,
        type: "error",
      });
    } else {
      toast({
        title: "Logout Failed",
        description: defaultApiErrorMessage,
        type: "error",
      });
    }

    return { success: false };
  }
};
