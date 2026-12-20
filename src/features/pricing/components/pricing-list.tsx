import { Button } from "@/components/ui/button";
import { paths } from "@/config/paths";
import { AuthContext } from "@/lib/auth-context";
import { CircleCheck, Link2, ChartNoAxesColumn } from "lucide-react";
import { useContext } from "react";
import { Link } from "react-router";

const plans = [
  {
    title: "Free",
    price: 0,
    icon: Link2,
    benefits: ["3 links per month", "Links stay active for 7 days"],
  },
  {
    title: "Plus",
    price: 6,
    icon: ChartNoAxesColumn,
    benefits: [
      "100 links per month",
      "Links stay active for 30 days",
      "Click analytics",
      "Custom links",
    ],
  },
];

export function PricingList() {
  const account = useContext(AuthContext)?.account;
  return (
    <div className="mt-12 grid gap-6 md:grid-cols-2">
      {plans.map(({ title, price, icon: Icon, benefits }) => {
        const current = account?.plan?.code === title.toLowerCase();
        return (
          <section
            key={title}
            className={`panel flex flex-col p-7 sm:p-9 ${price ? "border-primary ring-2 ring-primary/10" : ""}`}
          >
            <h2 className="flex items-center gap-3 text-2xl font-semibold tracking-tight">
              <span className="rounded-xl bg-accent p-2.5 text-primary">
                <Icon />
              </span>
              {title}
            </h2>
            <p className="my-7 text-muted-foreground">
              <strong className="mr-2 text-5xl font-semibold tracking-tight text-foreground">
                ${price}
              </strong>{" "}
              / month
            </p>
            <ul className="flex-1 space-y-4 border-t pt-6 pb-10">
              {benefits.map((b) => (
                <li key={b} className="flex items-center gap-3">
                  <CircleCheck className="size-5 text-primary" />
                  {b}
                </li>
              ))}
            </ul>
            {current ? (
              <p className="rounded-xl bg-accent py-3 text-center font-medium text-accent-foreground">
                Current plan
              </p>
            ) : price ? (
              <p className="py-3 text-center text-sm text-muted-foreground">
                Online upgrades are unavailable.
              </p>
            ) : !account ? (
              <Button asChild size="lg">
                <Link to={paths.auth.register.path}>Get started free</Link>
              </Button>
            ) : null}
          </section>
        );
      })}
    </div>
  );
}
