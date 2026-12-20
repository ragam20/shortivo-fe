import { Form, FormField, PasswordFormField } from "@/components/ui/form/form";
import { Input } from "@/components/ui/input";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { useContext, useState } from "react";
import { AuthContext } from "@/lib/auth-context";

const schema = z.object({
  email: z
    .string()
    .nonempty("Email is required")
    .email("Enter a valid email address"),
  password: z.string().nonempty("Password is required"),
});

type LoginFormValues = z.infer<typeof schema>;

type LoginForm = {
  onSuccess: () => void;
};

export const LoginForm = ({ onSuccess }: LoginForm) => {
  const [showPassword, setShowPassword] = useState(false);
  const [errMessage, setErrMessage] = useState<string | null>(null);
  const ctx = useContext(AuthContext);

  const onSubmit = async (data: LoginFormValues) => {
    if (!ctx) {
      setErrMessage("Authentication is not available.");
      return;
    }

    setErrMessage(null);
    try {
      await ctx.login(data);
      onSuccess();
    } catch (err) {
      setErrMessage(
        (err instanceof Error && err.message) ||
          "Unable to continue. Please try again.",
      );
    }
  };

  return (
    <>
      {errMessage && (
        <p
          role="alert"
          className="mb-4 rounded-lg bg-destructive/5 p-3 text-sm text-destructive"
        >
          {errMessage}
        </p>
      )}
      <Form className="grid gap-5" schema={schema} onSubmit={onSubmit}>
        {({ register, errors, state }) => (
          <>
            <FormField label="Email" error={errors.email}>
              <Input
                type="email"
                placeholder="you@example.com"
                autoComplete="email"
                {...register("email")}
              />
            </FormField>
            <PasswordFormField
              label="Password"
              error={errors.password}
              showPassword={showPassword}
              setShowPassword={setShowPassword}
            >
              <Input
                type={showPassword ? "text" : "password"}
                autoComplete="current-password"
                {...register("password")}
              />
            </PasswordFormField>

            <Button type="submit" size="lg" disabled={state.isSubmitting}>
              {state.isSubmitting ? "Please wait…" : "Sign in"}
            </Button>
          </>
        )}
      </Form>
    </>
  );
};
