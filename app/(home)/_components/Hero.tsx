import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  ArrowRight,
  BookOpen,
  FileText,
  FolderOpen,
  MessageSquareText,
  Plus,
  Search,
} from "lucide-react";
import { cn } from "cn";

const Hero = () => {
  const sources = [
    { title: "Product kickoff notes", detail: "PDF · 8 pages", icon: FileText },
    {
      title: "Q4 planning brief",
      detail: "Document · Updated today",
      icon: BookOpen,
    },
    { title: "Onboarding review", detail: "PDF · 5 pages", icon: FileText },
  ];

  const workspaceItems = [
    { label: "New conversation", icon: Plus, selected: true },
    { label: "Search", icon: Search, selected: false },
    { label: "Your library", icon: FolderOpen, selected: false },
  ];

  const stats = [
    { value: "One", label: "home for your knowledge" },
    { value: "Your files", label: "ready to search and explore" },
    { value: "Grounded", label: "answers with their sources" },
  ];

  return (
    <section className="px-5 pb-12 pt-12 sm:px-8 sm:pt-16 lg:px-10 lg:pt-20">
      <div className="mx-auto max-w-5xl text-center">
        <h1 className="mx-auto max-w-4xl text-4xl font-semibold leading-20 tracking-tighter text-foreground sm:text-5xl md:text-6xl lg:text-7xl">
          Your knowledge,
          <br />
          all in one place.
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-muted-foreground sm:mt-6 sm:text-lg sm:leading-8">
          Bring your notes and documents together, then ask Record to help you
          find the ideas and answers you need.
        </p>
        <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:mt-8 sm:flex-row">
          <Button
            nativeButton={false}
            render={<Link href="/signup" />}
            size="lg"
            className="button shadow-lifted"
          >
            Start building your library
            <ArrowRight aria-hidden="true" className="size-4" />
          </Button>
          <p className="text-xs text-muted-foreground">
            Your ideas, ready when you are.
          </p>
        </div>
      </div>

      <div id="workspace" className="relative mx-auto mt-12 max-w-6xl sm:mt-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-x-10 bottom-0 -z-10 h-3/4 rounded-2xl bg-primary/10 blur-3xl"
        />
        <div className="grid items-stretch gap-4 md:grid-cols-3 lg:grid-cols-12 lg:gap-5">
          <Card className="order-2 rounded-2xl border-border/70 bg-card/90 py-0 shadow-lifted backdrop-blur md:order-1 md:col-span-1 lg:col-span-3">
            <CardHeader className="border-b border-border/70 px-4 py-4">
              <span className="text-xs font-semibold tracking-wide text-foreground">
                YOUR WORKSPACE
              </span>
            </CardHeader>
            <CardContent className="p-3">
              <p className="mb-2 px-2 text-xs font-medium text-muted-foreground">
                Workspace
              </p>
              <div className="space-y-1">
                {workspaceItems.map(({ label, icon: Icon, selected }) => (
                  <div
                    key={label}
                    className={cn(
                      "flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-xs",
                      selected
                        ? "bg-accent text-accent-foreground"
                        : "text-muted-foreground",
                    )}
                  >
                    <Icon aria-hidden="true" className="size-3.5 shrink-0" />
                    <span className="truncate">{label}</span>
                  </div>
                ))}
              </div>

              <div className="my-4 border-t border-border/70" />
              <p className="mb-2 px-2 text-xs font-medium text-muted-foreground">
                RECENT
              </p>
              <div className="space-y-2 px-2">
                <p className="truncate text-xs text-foreground">
                  Product kickoff
                </p>
                <p className="truncate text-xs text-muted-foreground">
                  Notes on research
                </p>
                <p className="truncate text-xs text-muted-foreground">
                  Ideas to revisit
                </p>
              </div>
            </CardContent>
            <div className="mt-auto border-t border-border/70 p-3">
              <Button
                nativeButton={false}
                render={<Link href="/assets/upload" />}
                variant="secondary"
                className="button w-full justify-start gap-2 text-xs"
              >
                <Plus aria-hidden="true" className="size-3.5" />
                Add to your library
              </Button>
            </div>
          </Card>

          <Card className="order-1 min-h-88 rounded-2xl border-border/70 bg-card/95 py-0 shadow-lifted backdrop-blur md:order-2 md:col-span-2 lg:col-span-6">
            <CardHeader className="flex-row items-center justify-between border-b border-border/70 px-4 py-4 sm:px-5">
              <div className="flex items-center gap-2.5">
                <span className="flex size-8 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <MessageSquareText aria-hidden="true" className="size-4" />
                </span>
                <div>
                  <CardTitle className="text-sm">
                    Conversation with Noah
                  </CardTitle>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    Exploring your library
                  </p>
                </div>
              </div>
            </CardHeader>

            <CardContent className="flex flex-1 flex-col gap-5 p-4 sm:p-5">
              <div className="ml-auto w-11/12 rounded-2xl rounded-br-md bg-user-bubble px-3.5 py-2.5 text-xs leading-5 text-user-bubble-foreground sm:w-3/4 sm:px-4">
                What were the main takeaways from the product kickoff?
              </div>

              <div className="flex gap-3">
                <div className="min-w-0 flex-1">
                  <p className="mb-2 text-xs font-semibold text-foreground">
                    Noah
                  </p>
                  <p className="text-xs leading-5 text-muted-foreground sm:text-sm sm:leading-6">
                    The team aligned on three priorities: make onboarding
                    clearer, bring library search forward, and keep the first
                    release focused. These notes also call out a need to
                    validate the flow with new users.
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {["Product kickoff notes", "Q4 planning brief"].map(
                      (source) => (
                        <span
                          key={source}
                          className="inline-flex items-center gap-1.5 rounded-md border border-border/80 bg-muted/60 px-2 py-1 text-xs text-muted-foreground"
                        >
                          <FileText aria-hidden="true" className="size-3" />
                          {source}
                        </span>
                      ),
                    )}
                  </div>
                </div>
              </div>

              <div className="mt-auto flex items-center gap-2 rounded-xl border border-border/80 bg-background px-3 py-2.5 text-xs text-muted-foreground">
                <Search aria-hidden="true" className="size-3.5 shrink-0" />
                <span className="truncate">
                  Ask something about your knowledge...
                </span>
                <ArrowRight
                  aria-hidden="true"
                  className="ml-auto size-3.5 shrink-0 text-primary"
                />
              </div>
            </CardContent>
          </Card>

          <Card className="order-3 rounded-2xl border-border/70 bg-card/90 py-0 shadow-lifted backdrop-blur md:col-span-3 lg:order-3 lg:col-span-3">
            <CardHeader className="px-4 py-4">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-sm">Sources</CardTitle>
                  <p className="mt-1 text-xs text-muted-foreground">
                    Where this answer came from
                  </p>
                </div>
                <span className="rounded-full bg-primary/10 px-2 py-1 text-xs font-medium text-primary">
                  3 found
                </span>
              </div>
            </CardHeader>
            <CardContent className="space-y-2 px-3 pb-4">
              {sources.map(({ title, detail, icon: Icon }, index) => (
                <div
                  key={title}
                  className="flex items-start gap-2.5 rounded-xl border border-border/70 bg-background/80 p-2.5"
                >
                  <span className="flex size-7 shrink-0 items-center justify-center rounded-lg bg-accent text-accent-foreground">
                    <Icon aria-hidden="true" className="size-3.5" />
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-xs font-medium text-foreground">
                      {title}
                    </p>
                    <p className="mt-1 truncate text-xs text-muted-foreground">
                      {detail}
                    </p>
                  </div>
                  <span className="ml-auto shrink-0 text-xs text-muted-foreground">
                    {index + 1}
                  </span>
                </div>
              ))}
              <p className="px-1 pt-1 text-xs leading-4 text-muted-foreground">
                Answers stay connected to the notes and documents you save.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>

      <div
        id="features"
        className="mx-auto mt-12 grid max-w-5xl grid-cols-1 border-t border-border/70 sm:mt-16 sm:grid-cols-3"
      >
        {stats.map(({ value, label }, index) => (
          <div
            key={value}
            className={cn(
              "px-4 py-6 text-center sm:py-7",
              index > 0
                ? "border-t border-border/70 sm:border-l sm:border-t-0"
                : "",
            )}
          >
            <p className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
              {value}
            </p>
            <p className="mt-2 text-xs text-muted-foreground sm:text-sm">
              {label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Hero;
