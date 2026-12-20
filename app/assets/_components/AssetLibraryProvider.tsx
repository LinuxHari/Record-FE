"use client";

import { createContext, useContext, useState, type ReactNode } from "react";

export type LibraryAsset = {
  id: string;
  name: string;
  size: number;
  type: "PDF" | "DOCX";
  addedAt: string;
  status: "Ready" | "Reprocessing";
};

type AssetLibraryContextValue = {
  assets: LibraryAsset[];
  addFiles: (files: File[]) => void;
  replaceAsset: (id: string, file: File) => void;
  deleteAsset: (id: string) => void;
};

const AssetLibraryContext = createContext<AssetLibraryContextValue | null>(
  null,
);

const INITIAL_ASSETS: LibraryAsset[] = [
  {
    id: "demo-product-overview",
    name: "Product overview.pdf",
    size: 2_450_000,
    type: "PDF",
    addedAt: "2025-02-14T09:00:00.000Z",
    status: "Ready",
  },
  {
    id: "demo-workspace-onboarding",
    name: "Workspace onboarding.docx",
    size: 987_000,
    type: "DOCX",
    addedAt: "2025-02-10T09:00:00.000Z",
    status: "Ready",
  },
];

export function AssetLibraryProvider({ children }: { children: ReactNode }) {
  const [assets, setAssets] = useState<LibraryAsset[]>(INITIAL_ASSETS);

  const addFiles = (files: File[]) => {
    const addedAt = new Date().toISOString();
    const newAssets = files.map((file) => ({
      id: crypto.randomUUID(),
      name: file.name,
      size: file.size,
      type: file.name.toLowerCase().endsWith(".pdf")
        ? ("PDF" as const)
        : ("DOCX" as const),
      addedAt,
      status: "Reprocessing" as const,
    }));

    setAssets((current) => [...current, ...newAssets]);
    setTimeout(() => {
      setAssets((current) =>
        current.map((asset) =>
          newAssets.some(
            (newAsset) =>
              newAsset.id === asset.id && newAsset.addedAt === asset.addedAt,
          )
            ? { ...asset, status: "Ready" }
            : asset,
        ),
      );
    }, 1800);
  };

  const replaceAsset = (id: string, file: File) => {
    const addedAt = new Date().toISOString();
    setAssets((current) =>
      current.map((asset) =>
        asset.id === id
          ? {
              ...asset,
              name: file.name,
              size: file.size,
              addedAt,
              status: "Reprocessing",
            }
          : asset,
      ),
    );
    setTimeout(() => {
      setAssets((current) =>
        current.map((asset) =>
          asset.id === id && asset.addedAt === addedAt
            ? { ...asset, status: "Ready" }
            : asset,
        ),
      );
    }, 1800);
  };

  const deleteAsset = (id: string) => {
    setAssets((current) => current.filter((asset) => asset.id !== id));
  };

  return (
    <AssetLibraryContext.Provider
      value={{ assets, addFiles, replaceAsset, deleteAsset }}
    >
      {children}
    </AssetLibraryContext.Provider>
  );
}

export function useAssetLibrary() {
  const context = useContext(AssetLibraryContext);
  if (!context) {
    throw new Error(
      "useAssetLibrary must be used within an AssetLibraryProvider",
    );
  }
  return context;
}
