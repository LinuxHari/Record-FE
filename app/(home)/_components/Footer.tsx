import { Logo } from "@/components/ui/logo"
import Link from "next/link"

const Footer = () => {
  return (
    <footer className="border-t border-border/60 px-5 py-8 sm:px-8 lg:px-10">
        <div className="mx-auto grid max-w-7xl gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Logo />
            <p className="mt-3 max-w-xs text-xs leading-5 text-muted-foreground">
              A thoughtful home for your notes, documents, and the ideas that
              connect them.
            </p>
          </div>
          <div>
            <p className="text-xs font-semibold text-foreground">Explore</p>
            <div className="mt-3 flex flex-col gap-2 text-xs text-muted-foreground">
              <Link className="hover:text-foreground" href="#workspace">
                Product
              </Link>
              <Link className="hover:text-foreground" href="#how-it-works">
                How it works
              </Link>
              <Link className="hover:text-foreground" href="/assets">
                Your library
              </Link>
            </div>
          </div>
          <div>
            <p className="text-xs font-semibold text-foreground">Get started</p>
            <div className="mt-3 flex flex-col gap-2 text-xs text-muted-foreground">
              <Link className="hover:text-foreground" href="/signup">
                Create an account
              </Link>
              <Link className="hover:text-foreground" href="/login">
                Log in
              </Link>
            </div>
          </div>
          <div>
            <p className="text-xs font-semibold text-foreground">Your workspace</p>
            <div className="mt-3 flex flex-col gap-2 text-xs text-muted-foreground">
              <Link className="hover:text-foreground" href="/assets/upload">
                Add sources
              </Link>
              <Link className="hover:text-foreground" href="/chat/new">
                Start a conversation
              </Link>
            </div>
          </div>
        </div>
        <div className="mx-auto mt-8 max-w-7xl border-t border-border/60 pt-4 text-center text-xs text-muted-foreground sm:text-left">
          A home for your knowledge.
        </div>
      </footer>
  )
}

export default Footer