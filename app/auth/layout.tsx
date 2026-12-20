import Link from "next/link";

const Layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <main className="relative isolate flex min-h-dvh items-center justify-center overflow-hidden bg-wash px-4 py-10 sm:px-6 lg:px-8">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-1/4 -z-10 size-80 rounded-full bg-primary/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 bottom-0 -z-10 size-96 rounded-full bg-info/10 blur-3xl"
      />
      <section className="w-full max-w-md rounded-3xl border border-border/80 bg-card/95 p-6 shadow-lifted backdrop-blur sm:p-10">
        {children}
      </section>
    </main>
  );
};

export default Layout;
