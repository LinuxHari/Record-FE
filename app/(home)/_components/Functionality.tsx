import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BookOpen, FileText, FolderOpen, MessageSquareText } from "lucide-react";

const Functionality = () => {
    const functionalitiies = [
              {
                number: "01",
                title: "Bring your sources together",
                description:
                  "Save the notes and documents you want to find again.",
              },
              {
                number: "02",
                title: "Ask in your own words",
                description:
                  "Start with a question, a topic, or a detail you remember.",
              },
              {
                number: "03",
                title: "Follow the context",
                description:
                  "Explore an answer alongside the sources behind it.",
              },
            ]
    
    const features = [
                {
                  icon: FileText,
                  title: "Documents",
                  detail: "Plans, briefs, and reports",
                },
                {
                  icon: BookOpen,
                  title: "Reading notes",
                  detail: "Thoughts worth keeping",
                },
                {
                  icon: MessageSquareText,
                  title: "Conversations",
                  detail: "Questions and discoveries",
                },
                {
                  icon: FolderOpen,
                  title: "Collections",
                  detail: "Ideas gathered together",
                },
              ]
  return (
    <section
      aria-labelledby="how-it-works"
      className="px-5 py-16 sm:px-8 sm:py-20 lg:px-10 lg:py-24"
    >
      <div className="mx-auto max-w-5xl">
        <div className="text-center">
          <span className="inline-flex rounded-full border border-primary/15 bg-card/80 px-3 py-1 text-xs font-medium text-primary">
            HOW IT WORKS
          </span>
          <h2
            id="how-it-works"
            className="mx-auto mt-4 max-w-2xl text-3xl font-semibold leading-tight sm:text-4xl"
          >
            A simple way to put your knowledge to work
          </h2>
        </div>

        <div className="mt-10 grid gap-8 md:grid-cols-2 md:items-center md:gap-12">
          <ol className="space-y-6">
            {functionalitiies.map(({ number, title, description }, index) => (
              <li key={number} className="relative flex gap-4">
                {index < 2 && (
                  <span
                    aria-hidden="true"
                    className="absolute left-4 top-8 bottom-0 w-px bg-border"
                  />
                )}
                <span className="relative z-10 flex size-8 shrink-0 items-center justify-center rounded-full border border-border bg-background text-xs font-semibold text-primary">
                  {number}
                </span>
                <div className="pt-0.5">
                  <h3 className="text-sm font-semibold text-foreground">
                    {title}
                  </h3>
                  <p className="mt-1 text-xs leading-5 text-muted-foreground">
                    {description}
                  </p>
                </div>
              </li>
            ))}
          </ol>

          <Card className="rounded-2xl border-border/70 bg-card/90 p-1 shadow-lifted">
            <CardHeader className="px-4 pb-3 pt-4 sm:px-5">
              <CardTitle className="text-sm">
                A library that feels like yours
              </CardTitle>
              <p className="text-xs leading-5 text-muted-foreground">
                Keep the material you care about close, and find it when it
                matters.
              </p>
            </CardHeader>
            <CardContent className="grid grid-cols-2 gap-2 p-3 sm:gap-3">
              {features.map(({ icon: Icon, title, detail }) => (
                <div
                  key={title}
                  className="rounded-xl border border-border/70 bg-background/80 p-3 sm:p-4"
                >
                  <span className="flex size-8 items-center justify-center rounded-lg bg-accent text-accent-foreground">
                    <Icon aria-hidden="true" className="size-4" />
                  </span>
                  <p className="mt-3 text-xs font-medium text-foreground">
                    {title}
                  </p>
                  <p className="mt-1 text-xs leading-4 text-muted-foreground">
                    {detail}
                  </p>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Functionality;
