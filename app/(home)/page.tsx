import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  FileText,
  FolderOpen,
  MessageSquareText,
  Search,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import Header from "./_components/Header";
import Hero from "./_components/Hero";
import Footer from "./_components/Footer";
import Functionality from "./_components/Functionality";
import Knowledge from "./_components/Knowledge";
import Banner from "./_components/Banner";
import Features from "./_components/Features";

export default function Home() {
  return (
    <main className="relative isolate min-h-screen overflow-hidden bg-background">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-208 bg-wash"
      />
      <Header />
      <Hero />
      <Functionality />
      <Knowledge />
      <Features />
      <Banner />
      <Footer />
    </main>
  );
}
