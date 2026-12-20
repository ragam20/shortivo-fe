import { Button } from "@/components/ui/button";
import { Brand } from "@/components/ui/brand";
import { paths } from "@/config/paths";
import { Link } from "react-router";

export function NotFoundRoute() {
  return (
    <main className="flex min-h-svh flex-col items-center justify-center gap-5 bg-muted px-5 text-center">
      <Brand />
      <h1 className="page-title">404 · Page not found</h1>
      <p className="text-muted-foreground">
        Check the URL or return to Shortivo.
      </p>
      <div className="flex flex-wrap justify-center gap-3">
        <Button asChild>
          <Link to={paths.landing.getHref()}>Go home</Link>
        </Button>
        <Button asChild variant="outline">
          <Link to={paths.app.home.getHref()}>Go to dashboard</Link>
        </Button>
      </div>
    </main>
  );
}
