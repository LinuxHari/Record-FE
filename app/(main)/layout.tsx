import { redirect } from "next/navigation";
import { getUser } from "./api";
import { UserStoreProvider } from "./provider";

export default async function MainLayout({ children }: LayoutProps<"/">) {
  const user = await getUser({ server: true });

  if (!user.success) redirect("/login");

  return (
    <UserStoreProvider
      initState={{ ...user.data, createdAt: user.data.created_at }}
    >
      {children}
    </UserStoreProvider>
  );
}
