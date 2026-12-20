import { ContentLayout } from "@/components/layouts/content-layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Link } from "react-router";
import { paths } from "@/config/paths";
import { readPendingUrl, clearPendingUrl } from "@/features/link/pending-url";
import {
  createLink,
  createLinkInputSchema,
} from "@/features/link/api/create-link";
import { LinkRows } from "@/features/link/components/link-rows";
import { useLinks } from "@/features/link/hooks/use-links";
import { MonthLimitText } from "@/features/link/components/monthly-limit";
import { getDomainName } from "@/utils/url-util";
import { Link2, LoaderCircle, ArrowRight } from "lucide-react";
import { type FormEvent, useState, useEffect } from "react";
import { toast } from "sonner";

export const HomeRoute = () => {
  const recentLinks = useLinks(3);
  const [url, setUrl] = useState(readPendingUrl);
  useEffect(clearPendingUrl, []);
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [monthLimitRefreshKey, setMonthLimitRefreshKey] = useState(0);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const parsed = createLinkInputSchema.safeParse({ url });

    if (!parsed.success) {
      setError(parsed.error.flatten().fieldErrors.url?.[0] ?? "Invalid URL");
      return;
    }

    setError(null);
    setIsSubmitting(true);

    try {
      await createLink({
        url: parsed.data.url,
        title: getDomainName(parsed.data.url),
      });

      setUrl("");
      recentLinks.refetch();
      setMonthLimitRefreshKey((prev) => prev + 1);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to create link");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <ContentLayout>
      <h1 className="page-title">Create a short link</h1>
      <div className="mt-7 grid gap-5 xl:grid-cols-[2fr_1fr]">
        <form className="panel p-6 sm:p-8" noValidate onSubmit={handleSubmit}>
          <label
            htmlFor="destination"
            className="text-lg font-semibold tracking-tight"
          >
            Destination URL
          </label>
          <div className="relative mt-4">
            <Link2 className="absolute left-4 top-1/2 size-5 -translate-y-1/2 text-muted-foreground" />
            <Input
              type="url"
              className="pl-12"
              value={url}
              id="destination"
              placeholder="https://example.com"
              onChange={(e) => {
                setUrl(e.target.value);
                setError(null);
              }}
              aria-invalid={!!error}
              aria-describedby="destination-note"
              disabled={isSubmitting}
            />
          </div>
          <p
            className={
              error
                ? "mt-2 text-sm text-destructive"
                : "mt-2 text-sm text-muted-foreground"
            }
            aria-live="polite"
            id="destination-note"
          >
            {error ||
              "We’ll use the domain as the title. You can edit it later."}
          </p>
          <Button
            type="submit"
            disabled={isSubmitting}
            className="mt-6 w-full sm:w-auto"
          >
            {isSubmitting ? (
              <>
                <LoaderCircle className="animate-spin" />
                Creating…
              </>
            ) : (
              "Create short link"
            )}
          </Button>
        </form>
        <MonthLimitText refreshKey={monthLimitRefreshKey} />
      </div>
      <p
        role="status"
        className="mt-4 text-sm font-medium text-emerald-700 empty:hidden"
      >
        {monthLimitRefreshKey > 0 && !url && "Short link created."}
      </p>
      <section className="mt-9">
        <div className="mb-4 flex items-center justify-between gap-2">
          <h2 className="text-xl font-semibold tracking-tight">Recent links</h2>
          <Link
            to={paths.app.links.getHref()}
            className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
          >
            View all links <ArrowRight className="size-4" />
          </Link>
        </div>
        <LinkRows
          result={recentLinks}
          emptyMessage="Your most recent links will appear here. Paste a URL above to create your first link."
        />
      </section>
    </ContentLayout>
  );
};
