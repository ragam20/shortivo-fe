import { Button } from "@/components/ui/button";
import { Brand } from "@/components/ui/brand";
import { paths } from "@/config/paths";
import { Link } from "react-router";

export function RouteErrorBoundary() {
  return (
    <main className="flex min-h-svh flex-col items-center justify-center gap-5 bg-muted px-5 text-center">
      <Brand />
      <h1 className="page-title">This page couldn’t load</h1>
      <p className="text-muted-foreground">
        Try again or return to your dashboard.
      </p>
      <div className="flex flex-wrap justify-center gap-3">
        <Button onClick={() => window.location.reload()}>Try again</Button>
        <Button asChild variant="outline">
          <Link to={paths.app.home.getHref()}>Go to dashboard</Link>
        </Button>
      </div>
    </main>
  );
}
