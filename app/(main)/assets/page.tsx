"use client";

import Link from "next/link";
import { FileText, Upload } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useAssetLibrary } from "./_components/AssetLibraryProvider";
import AssetRow from "./_components/AssetRow";
import { MAX_FILE_SIZE } from "./constants";
import { fileSizeFormatter } from "./utils";

const AssetsPage = () => {
  const { assets } = useAssetLibrary();

  return (
    <main className="flex min-w-0 flex-1 flex-col overflow-y-auto bg-wash">
      <div className="mx-auto w-full max-w-5xl px-5 py-10 sm:px-8 sm:py-12">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-3xl font-semibold tracking-tight">Assets</h1>
            <p className="mt-2 text-sm text-muted-foreground">
              Documents available to your workspace.
            </p>
          </div>
          <Button
            render={<Link href="/assets/upload" />}
            nativeButton={false}
            className="button"
          >
            <Upload aria-hidden="true" />
            Upload files
          </Button>
        </div>

        <Card className="mt-8">
          <CardHeader className="border-b">
            <CardTitle>Documents</CardTitle>
            <CardDescription>
              PDF and DOCX files, up to {fileSizeFormatter(MAX_FILE_SIZE)} each.
            </CardDescription>
          </CardHeader>
          <CardContent className="p-0">
            {assets.length ? (
              <ul aria-label="Uploaded documents" className="divide-y">
                {assets.map((asset) => (
                  <AssetRow key={asset.id} asset={asset} />
                ))}
              </ul>
            ) : (
              <div className="flex flex-col items-center px-6 py-14 text-center">
                <FileText
                  aria-hidden="true"
                  className="size-8 text-muted-foreground"
                />
                <h2 className="mt-4 text-base font-medium">No documents yet</h2>
                <p className="mt-1 max-w-sm text-sm text-muted-foreground">
                  Upload a PDF or DOCX file to add it to your workspace.
                </p>
                <Button
                  render={<Link href="/assets/upload" />}
                  nativeButton={false}
                  variant="outline"
                  className="button"
                >
                  <Upload aria-hidden="true" />
                  Upload files
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </main>
  );
};

export default AssetsPage;
