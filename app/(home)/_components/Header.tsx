import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/ui/logo";

const Header = () => {
  return (
    <header className="mx-auto flex w-full max-w-7xl items-center justify-between px-5 py-5 sm:px-8 lg:px-10">
      <Logo />
      <nav
        aria-label="Main navigation"
        className="hidden items-center gap-8 text-sm text-muted-foreground md:flex"
      >
        <Link
          className="transition-colors hover:text-foreground"
          href="#workspace"
        >
          Product
        </Link>
        <Link
          className="transition-colors hover:text-foreground"
          href="#features"
        >
          How it works
        </Link>
        <Link
          className="transition-colors hover:text-foreground"
          href="/assets"
        >
          Your library
        </Link>
      </nav>

      <div className="flex items-center gap-2 sm:gap-3">
        <Button
          nativeButton={false}
          render={<Link href="/login" />}
          variant="ghost"
          className="button bg-transparent hidden sm:inline-flex"
        >
          Log in
        </Button>
        <Button
          nativeButton={false}
          render={<Link href="/signup" />}
          className="button gap-2"
        >
          Get started
          <ArrowRight aria-hidden="true" className="size-4" />
        </Button>
      </div>
    </header>
  );
};

export default Header;
