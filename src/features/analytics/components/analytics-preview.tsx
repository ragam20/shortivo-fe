import { Link } from "react-router";
import { paths } from "@/config/paths";
import { dummyTopLinks } from "../data";
import { Summary } from "./link-count";
import { RankedLinks } from "./top-links";

export function PreviewNotice() {
  return (
    <p className="rounded-xl bg-accent px-5 py-4 text-sm text-accent-foreground">
      You’re viewing sample data. Analytics are included with Plus.{" "}
      <Link
        to={paths.pricing.path}
        className="font-semibold underline underline-offset-2"
      >
        Compare plans
      </Link>
    </p>
  );
}
export function AnalyticsPreview() {
  return (
    <>
      <PreviewNotice />
      <Summary links={65} clicks={6250} top={dummyTopLinks[0].shortURL} />
      <RankedLinks links={dummyTopLinks} preview />
    </>
  );
}
