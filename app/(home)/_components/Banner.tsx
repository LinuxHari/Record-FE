import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

const Banner = () => {
  return (
    <section className="px-5 pb-16 sm:px-8 sm:pb-20 lg:px-10">
      <div className="relative mx-auto max-w-5xl overflow-hidden rounded-3xl border border-primary/15 bg-wash px-6 py-10 text-center sm:px-10 sm:py-14">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-1/4 bottom-0 h-20 rounded-full bg-primary/15 blur-3xl"
        />
        <h2 className="relative text-3xl font-semibold sm:text-4xl">
          Make room for your next good idea.
        </h2>
        <p className="relative mx-auto mt-3 max-w-lg text-sm leading-6 text-muted-foreground">
          Bring the things you know together, and make them easier to return to.
        </p>
        <Button
          nativeButton={false}
          render={<Link href="/signup" />}
          size="lg"
          className="button relative mt-6 shadow-lifted"
        >
          Get started
          <ArrowRight aria-hidden="true" className="size-4" />
        </Button>
      </div>
    </section>
  );
};

export default Banner;
