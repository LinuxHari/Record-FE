"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { UploadForm } from "./UploadForm";

export default function UploadPage() {
  const router = useRouter();

  return (
    <main className="flex min-w-0 flex-1 flex-col overflow-y-auto bg-wash">
      <div className="mx-auto w-full max-w-3xl px-5 py-8 sm:px-8 sm:py-12">
        <Button
          render={<Link href="/assets" />}
          nativeButton={false}
          variant="ghost"
          className="-ml-2 mb-5 h-9 gap-2 px-2"
        >
          <ArrowLeft aria-hidden="true" />
          Back to assets
        </Button>
        <Card>
          <CardHeader>
            <CardTitle className="text-xl">Upload documents</CardTitle>
            <CardDescription>
              Add PDF or DOCX files to your workspace. Each file can be up to
              500 MB.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <UploadForm onComplete={() => router.push("/assets")} />
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
