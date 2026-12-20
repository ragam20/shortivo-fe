import { Brand } from "@/components/ui/brand";
import { PricingList } from "@/features/pricing/components/pricing-list";
import { ArrowLeft } from "lucide-react";
import { Link } from "react-router";
import { useContext } from "react";
import { AuthContext } from "@/lib/auth-context";
import { paths } from "@/config/paths";

export function PricingRoute() {
  const signedIn = !!useContext(AuthContext)?.account;
  return (
    <div className="min-h-svh bg-muted">
      <header className="border-b bg-white">
        <div className="mx-auto flex h-20 max-w-[1240px] items-center justify-between px-5 sm:px-8">
          <Brand dashboard={signedIn} />
          <Link
            className="flex items-center gap-2 text-sm font-medium hover:text-primary"
            to={signedIn ? paths.app.home.getHref() : paths.landing.path}
          >
            <ArrowLeft className="size-4" />
            {signedIn ? "Dashboard" : "Home"}
          </Link>
        </div>
      </header>
      <main className="mx-auto max-w-4xl px-5 py-14 sm:py-20">
        <h1 className="text-center text-4xl font-bold tracking-[-.05em] sm:text-5xl">
          Choose your plan
        </h1>
        <p className="mt-4 text-center text-lg text-muted-foreground">
          Start free or get more links and click analytics with Plus.
        </p>
        <PricingList />
      </main>
    </div>
  );
}
