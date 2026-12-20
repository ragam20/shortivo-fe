import { Button } from "@/components/ui/button";
import { Form, FormField, PasswordFormField } from "@/components/ui/form/form";
import { Input } from "@/components/ui/input";
import { z } from "zod";
import { useContext, useState } from "react";
import { AuthContext } from "@/lib/auth-context";

const passwordRules = [
  {
    label: "At least 5 characters",
    test: (val: string) => val.length >= 5,
  },
  {
    label: "One number",
    test: (val: string) => /[0-9]/.test(val),
  },
  {
    label: "One uppercase letter",
    test: (val: string) => /[A-Z]/.test(val),
  },
];

type PasswordCheck = {
  label: string;
  isValid: boolean;
};

function checkPassword(password: string): PasswordCheck[] {
  return passwordRules.map((rule) => ({
    label: rule.label,
    isValid: rule.test(password),
  }));
}

const passwordSchema = z.string().superRefine((val, ctx) => {
  passwordRules.forEach((rule) => {
    if (!rule.test(val)) {
      ctx.addIssue({
        code: "custom",
        message: rule.label,
      });
    }
  });
});

const schema = z.object({
  username: z.string().min(4, "Use at least 4 characters"),
  email: z
    .string()
    .nonempty("Email is required")
    .email("Enter a valid email address"),
  password: passwordSchema,
});

type RegisterFormValues = z.infer<typeof schema>;

type RegisterForm = {
  onSuccess: () => void;
};

export const RegisterForm = ({ onSuccess }: RegisterForm) => {
  const [showPassword, setShowPassword] = useState(false);
  const [showCheckList, setShowCheckList] = useState(false);
  const [errMessage, setErrMessage] = useState<string | null>(null);
  const ctx = useContext(AuthContext);

  const onSubmit = async (data: RegisterFormValues) => {
    if (!ctx) {
      setErrMessage("Authentication is not available.");
      return;
    }

    setErrMessage(null);

    try {
      await ctx.register(data);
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
        {({ register, errors, watch, state }) => (
          <>
            <FormField label="Username" error={errors.username}>
              <Input autoComplete="username" {...register("username")} />
            </FormField>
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
                autoComplete="new-password"
                {...register("password")}
                onFocus={() => setShowCheckList(true)}
                aria-describedby="password-rules"
              />
            </PasswordFormField>
            {showCheckList && (
              <ul id="password-rules" className="-mt-2 space-y-1 text-sm">
                {checkPassword(watch("password", "")).map((check) => (
                  <li
                    key={check.label}
                    className={
                      check.isValid
                        ? "text-emerald-700"
                        : "text-muted-foreground"
                    }
                  >
                    {check.isValid ? "✓" : "○"} {check.label}
                  </li>
                ))}
              </ul>
            )}
            <Button type="submit" size="lg" disabled={state.isSubmitting}>
              {state.isSubmitting ? "Please wait…" : "Create account"}
            </Button>
          </>
        )}
      </Form>
    </>
  );
};
