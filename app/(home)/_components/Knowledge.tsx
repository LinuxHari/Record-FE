import { BookOpen, FileText, Search } from "lucide-react";
import { Card } from "@/components/ui/card";
import { cn } from "cn";

const Knowledge = () => {
  const options = [
    { option: "Find what you saved", icon: Search },
    { option: "See where an answer came from", icon: FileText },
    { option: "Pick up an idea when you need it", icon: BookOpen },
  ];
  return (
    <section
      aria-labelledby="context-heading"
      className="bg-muted/40 px-5 py-16 sm:px-8 sm:py-20 lg:px-10 lg:py-24"
    >
      <div className="mx-auto max-w-5xl">
        <div className="text-center">
          <span className="inline-flex rounded-full border border-primary/15 bg-card/80 px-3 py-1 text-sm font-medium text-primary">
            YOUR KNOWLEDGE, CONNECTED
          </span>
          <h2
            id="context-heading"
            className="mx-auto mt-4 max-w-2xl text-3xl font-semibold leading-tight sm:text-4xl"
          >
            Keep the context close to every idea
          </h2>
        </div>

        <div className="mt-9 grid gap-6 md:grid-cols-2 md:items-center md:gap-10">
          <div className="space-y-2">
            {options.map((item, index) => (
              <div
                key={item.option}
                className={cn(
                  "flex items-center gap-3 rounded-xl border px-3 py-3 text-xs",
                  index === 0
                    ? "border-primary/20 bg-card text-foreground shadow-soft"
                    : "border-transparent text-muted-foreground",
                )}
              >
                <span className="flex size-7 shrink-0 items-center justify-center rounded-lg bg-accent text-accent-foreground">
                  <item.icon aria-hidden="true" className="size-3.5" />
                </span>
                {item.option}
              </div>
            ))}
          </div>
          <Card className="rounded-2xl border-border/70 bg-card/90 p-5 shadow-lifted sm:p-8">
            <p
              className="text-4xl leading-none text-primary/70"
              aria-hidden="true"
            >
              “
            </p>
            <p className="mt-2 text-lg font-medium leading-8 text-foreground sm:text-xl sm:leading-9">
              Your notes hold more than facts. They hold context, decisions, and
              the next question. Record helps bring it all back into view when
              you need it.
            </p>
            <p className="mt-5 text-xs font-medium text-muted-foreground">
              Built around your own sources
            </p>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Knowledge;
