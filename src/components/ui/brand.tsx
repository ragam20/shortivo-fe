import { Link } from "react-router";
import { paths } from "@/config/paths";

export function Brand({ dashboard = false }: { dashboard?: boolean }) {
  return (
    <Link
      to={dashboard ? paths.app.home.getHref() : paths.landing.path}
      aria-label="Shortivo home"
      className="inline-flex items-center gap-2 text-[25px] font-bold tracking-[-.055em]"
    >
      <img src="/favicon.svg" alt="" className="size-9" />
      <span className="group-data-[collapsible=icon]:hidden">Shortivo</span>
    </Link>
  );
}
