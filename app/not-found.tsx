import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "404 - Page Not Found",
};

export default function NotFound() {
  return (
    <main className=" min-h-screen w-full text-muted-foreground flex flex-col">
      <div className="bg-wash flex-1 items-center justify-center bg-background px-6 flex">
        <div className="flex flex-col items-center text-center">
          <h1 className="text-8xl leading-none font-bold tracking-wider">
            404
          </h1>

          <p className="mt-7 text-3xl font-normal">
            Sorry, we couldn&apos;t find this
            <br />
            page.
          </p>

          <Button
            nativeButton={false}
            render={<Link href="/signup" />}
            size="lg"
            className="button shadow-lifted my-8 px-8 font-semibold"
          >
            Go to Home page
          </Button>
        </div>
      </div>
    </main>
  );
}