import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { ArrowRight, FolderOpen, MessageSquareText, Search } from 'lucide-react'
import Link from 'next/link'
import { cn } from "cn"

const Features = () => {
    const features = [
              {
                icon: FolderOpen,
                title: "Build your library",
                description:
                  "Bring together documents and notes you want to keep at hand.",
                features: ["Add your first files", "Keep useful material together", "Return to it anytime"],
                action: "Add sources",
                href: "/assets/upload",
              },
              {
                icon: MessageSquareText,
                title: "Start a conversation",
                description:
                  "Ask a question and explore what your saved knowledge can tell you.",
                features: ["Ask in plain language", "Explore your saved material", "See related sources"],
                action: "Open Record",
                href: "/chat/new",
                featured: true,
              },
              {
                icon: Search,
                title: "Find what you need",
                description:
                  "Return to a useful detail, topic, or idea from your workspace.",
                features: ["Search your library", "Revisit recent conversations", "Keep exploring"],
                action: "Explore your library",
                href: "/assets",
              },
            ]
  
    return (
     <section
        aria-labelledby="get-started-heading"
        className="px-5 py-16 sm:px-8 sm:py-20 lg:px-10 lg:py-24"
      >
        <div className="mx-auto max-w-6xl">
          <div className="text-center">
            <span className="inline-flex rounded-full border border-primary/15 bg-card/80 px-3 py-1 text-[10px] font-medium text-primary">
              MAKE IT YOURS
            </span>
            <h2
              id="get-started-heading"
              className="mx-auto mt-4 max-w-2xl text-3xl font-semibold leading-tight sm:text-4xl"
            >
              Choose where you want to begin
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-muted-foreground">
              Start with a file, a question, or a space to gather your ideas.
            </p>
          </div>

          <div className="mt-9 grid gap-4 md:grid-cols-3">
            {features.map(
              ({
                icon: Icon,
                title,
                description,
                features,
                action,
                href,
                featured,
              }) => (
                <Card
                  key={title}
                  className={cn(
                    "flex h-full flex-col rounded-2xl py-0",
                    featured
                      ? "border-primary/30 bg-accent/50 shadow-lifted"
                      : "border-border/70 bg-card/90 shadow-soft",
                  )}
                >
                  <CardHeader className="px-5 pt-5">
                    <span className="flex size-9 items-center justify-center rounded-xl bg-primary/10 text-primary">
                      <Icon aria-hidden="true" className="size-4" />
                    </span>
                    <CardTitle className="mt-3 text-base">{title}</CardTitle>
                    <p className="min-h-10 text-xs leading-5 text-muted-foreground">
                      {description}
                    </p>
                  </CardHeader>
                  <CardContent className="flex flex-1 flex-col px-5 pb-5">
                    <ul className="mb-5 space-y-2 border-t border-border/70 pt-4">
                      {features.map((feature) => (
                        <li
                          key={feature}
                          className="flex items-center gap-2 text-xs text-muted-foreground"
                        >
                          <span className="size-1 rounded-full bg-primary/70" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                    <Button
                      nativeButton={false}
                      render={<Link href={href} />}
                      variant={featured ? "default" : "outline"}
                      className="button mt-auto w-full justify-center"
                    >
                      {action}
                      <ArrowRight aria-hidden="true" className="size-3.5" />
                    </Button>
                  </CardContent>
                </Card>
              ),
            )}
          </div>
        </div>
      </section>
  )
}

export default Features