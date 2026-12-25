import api from "@/lib/axios";
import { ApiResponse } from "@/types";
import toast from "@/lib/toast";
import { ChatMessage } from "./type";

export const getChat = async(id: string): Promise<ApiResponse<ChatMessage[]>> => {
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
