import { useContext, useState } from "react";
import { Link, Navigate, useNavigate } from "react-router";
import {
  ArrowRight,
  ChartNoAxesColumn,
  Folders,
  Link2,
  Menu,
  WandSparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Brand } from "@/components/ui/brand";
import { LinkArt } from "@/components/ui/link-art";
import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { paths } from "@/config/paths";
import { AuthContext } from "@/lib/auth-context";
import { trackEvent } from "@/lib/analytics";
import { createLinkInputSchema } from "@/features/link/api/create-link";
import { pendingUrlKey } from "@/features/link/pending-url";

const features = [
  {
    icon: WandSparkles,
    color: "bg-accent text-primary",
    title: "Shorten in seconds",
    body: "Turn a long URL into a link that’s easy to copy and share.",
  },
  {
    icon: Folders,
    color: "bg-[#e5f5f2] text-[#097e70]",
    title: "Stay organized",
    body: "Name your links and find them by title or creation date.",
  },
  {
    icon: ChartNoAxesColumn,
    color: "bg-[#fff0e3] text-[#c8601b]",
    title: "Track every click",
    body: "See where clicks come from and which devices people use with Plus.",
  },
];

export function Landing() {
  const auth = useContext(AuthContext);
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [error, setError] = useState("");
  if (auth?.account) return <Navigate to={paths.app.home.getHref()} replace />;
  function track(item_id: string, source: string) {
    trackEvent("select_content", {
      content_type: "landing_cta",
      item_id,
      source,
    });
  }
  function navigation(mobile: boolean) {
    const source = mobile ? "mobile_drawer" : "desktop_header";
    return (
      <>
        <a
          href="#features"
          onClick={() => setOpen(false)}
          className="hover:text-primary"
        >
          Features
        </a>
        <Link
          to={paths.pricing.path}
          onClick={() => track("pricing", source)}
          className="hover:text-primary"
        >
          Pricing
        </Link>
        <Link
          to={paths.auth.login.path}
          onClick={() => track("sign_in", source)}
          className="hover:text-primary md:ml-auto"
        >
          Sign in
        </Link>
        <Button asChild>
          <Link
            to={paths.auth.register.path}
            onClick={() => track(mobile ? "sign_up" : "get_started", source)}
          >
            Get started free
          </Link>
        </Button>
      </>
    );
  }
  return (
    <div className="flex min-h-svh flex-col">
      <header className="border-b border-border/70">
        <div className="mx-auto flex h-20 max-w-[1240px] items-center justify-between px-5 sm:px-8">
          <Brand />
          <nav className="ml-16 hidden flex-1 items-center gap-9 text-[15px] font-medium md:flex">
            {navigation(false)}
          </nav>
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                aria-label="Open navigation"
                className="md:hidden"
              >
                <Menu className="size-6" />
              </Button>
            </SheetTrigger>
            <SheetContent aria-describedby={undefined} className="p-6">
              <SheetTitle>Shortivo</SheetTitle>
              <nav className="mt-6 flex flex-col gap-7 font-medium">
                {navigation(true)}
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </header>
      <main className="mx-auto flex w-full max-w-[1240px] flex-1 flex-col px-5 sm:px-8">
        <section className="grid flex-1 items-center gap-6 py-12 lg:grid-cols-2 lg:gap-12 lg:py-16">
          <div className="mx-auto w-full max-w-xl">
            <h1 className="text-[clamp(2.65rem,5.65vw,5rem)] leading-[1.03] font-bold tracking-[-.065em]">
              Short links.
              <br />
              Bigger impact.
            </h1>
            <p className="mt-6 max-w-[28rem] text-lg leading-relaxed text-muted-foreground sm:text-xl">
              Shorten long URLs, manage your links, and see what gets clicked.
              All in one place.
            </p>
            <form
              className="mt-9"
              noValidate
              onSubmit={(e) => {
                e.preventDefault();
                const parsed = createLinkInputSchema.shape.url.safeParse(
                  new FormData(e.currentTarget).get("url"),
                );
                if (!parsed.success) {
                  setError(parsed.error.issues[0].message);
                  return;
                }
                try {
                  sessionStorage.setItem(pendingUrlKey, parsed.data);
                } catch {
                  setError(
                    "Enable browser storage or sign in first to shorten this link.",
                  );
                  return;
                }
                track("get_free_link", "hero_card");
                navigate(paths.auth.login.path);
              }}
            >
              <div className="flex flex-wrap items-center gap-2 rounded-2xl border border-input bg-white p-2 shadow-[0_6px_24px_#3623670d] focus-within:border-primary focus-within:ring-4 focus-within:ring-primary/10">
                <Link2 className="ml-2 size-5 text-muted-foreground" />
                <input
                  aria-label="Destination URL"
                  type="url"
                  name="url"
                  placeholder="Paste a long URL here"
                  className="h-12 min-w-0 flex-1 px-1 outline-none"
                  onChange={() => setError("")}
                  aria-invalid={!!error}
                  aria-describedby="url-note"
                />
                <Button size="lg" className="w-full sm:w-auto">
                  Shorten link <ArrowRight />
                </Button>
              </div>
              <p
                id="url-note"
                aria-live="polite"
                className={`mt-3 text-sm ${error ? "text-destructive" : "text-muted-foreground"}`}
              >
                {error ||
                  "Sign in or create a free account to finish shortening your link."}
              </p>
            </form>
          </div>
          <div className="mx-auto w-full max-w-xl">
            <LinkArt />
          </div>
        </section>
        <section
          id="features"
          aria-label="Features"
          className="grid gap-8 border-t py-10 md:grid-cols-3 md:py-12"
        >
          {features.map(({ icon: Icon, color, title, body }) => (
            <div className="flex gap-4 md:flex-col lg:flex-row" key={title}>
              <div
                className={`flex size-12 shrink-0 items-center justify-center rounded-2xl ${color}`}
              >
                <Icon className="size-6" />
              </div>
              <div>
                <h2 className="text-lg font-semibold tracking-tight">
                  {title}
                </h2>
                <p className="mt-1 max-w-[32ch] text-[15px] leading-6 text-muted-foreground">
                  {body}
                </p>
              </div>
            </div>
          ))}
        </section>
      </main>
      <footer className="border-t py-6 text-center text-sm text-muted-foreground">
        © {new Date().getFullYear()} Shortivo. All rights reserved.
      </footer>
    </div>
  );
}
