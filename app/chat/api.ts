import api from "@/lib/axios";
import { ApiResponse } from "@/types";
import toast from "@/lib/toast";

export const getChat = async <T>(id: string): Promise<ApiResponse<T>> => {
  try {
    const response = await api.get(`/chat/${id}`);
    return { success: true, data: response.data };
  } catch (error) {
    toast({
      title: "Error",
      description: "Failed to get chat.",
      type: "error",
    });
    return { success: false, error: "Failed to get chat." };
  }
};
