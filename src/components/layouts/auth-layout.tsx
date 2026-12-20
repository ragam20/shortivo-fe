import { Head } from "../seo/head";
import { Brand } from "../ui/brand";
import { LinkArt } from "../ui/link-art";
import { Button } from "../ui/button";
import { Link, useSearchParams } from "react-router";
import { paths } from "@/config/paths";
import { env } from "@/config/env";
import googleICPath from "@/assets/ic_google_color.svg";

export function AuthLayout({
  children,
  title,
  register = false,
}: {
  children: React.ReactNode;
  title: string;
  register?: boolean;
}) {
  const [params] = useSearchParams();
  const redirect = params.get("redirectTo");
  return (
    <>
      <Head
        title={title}
        description="Manage your short links with Shortivo."
      />
      <main className="grid min-h-svh lg:grid-cols-2">
        <div className="flex flex-col px-6 py-7 sm:px-12">
          <div>
            <Brand />
          </div>
          <div className="mx-auto my-auto w-full max-w-[420px] py-10">
            <h1 className="page-title">
              {register ? "Create your account" : "Welcome back"}
            </h1>
            <p className="mt-2 text-muted-foreground">
              {register ? "Already have an account?" : "New to Shortivo?"}{" "}
              <Link
                className="font-semibold text-primary hover:underline"
                to={
                  register
                    ? paths.auth.login.getHref(redirect)
                    : paths.auth.register.getHref(redirect)
                }
              >
                {register ? "Sign in" : "Create an account"}
              </Link>
            </p>
            <Button asChild variant="outline" size="lg" className="mt-8 w-full">
              <a href={env.API_URL + "/auth/google"}>
                <img src={googleICPath} className="size-5" alt="" />
                Continue with Google
              </a>
            </Button>
            <div className="my-6 flex items-center gap-4 text-sm text-muted-foreground before:h-px before:flex-1 before:bg-border after:h-px after:flex-1 after:bg-border">
              or use email
            </div>
            {children}
          </div>
        </div>
        <div className="hidden items-center justify-center bg-[#f4f1ff] px-12 lg:flex">
          <div className="w-full max-w-xl">
            <LinkArt />
          </div>
        </div>
      </main>
    </>
  );
}
