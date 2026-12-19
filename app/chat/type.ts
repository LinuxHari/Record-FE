export enum Role {
    User = "user",
    Assistant = "assistant",
    System = "system"
}

export type ChatMessage = {
  id: string;
  message: string;
  role: Role;
  timestamp: string;
}