import { isAxiosError } from "axios";
import api from "@/lib/axios";
import { ApiResponse } from "@/types";
import { User } from "./type";
import { cookies } from "next/headers";

export const getUser = async ({
  server = false,
}: {
  server: boolean;
}): Promise<ApiResponse<User>> => {
  const headers = server ? { Cookie: (await cookies()).toString() } : null;
  try {
    const response = await api.get("/user", {
      ...(headers && { headers }),
      withCredentials: true,
    });
    return { success: true, data: response.data.data };
  } catch (error) {
    if (isAxiosError(error)) {
      return { success: false, error: error.response?.data.data.message };
    }

    return { success: false, error: "User is not authenticated" };
  }
};
