import {
  FormProvider,
  useForm,
  type FieldError,
  type FieldErrors,
  type FieldValues,
  type FormState,
  type SubmitHandler,
  type UseFormRegister,
  type UseFormWatch,
} from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Label } from "../label";
import { useId } from "react";
import type { ZodType, z } from "zod";
import type React from "react";
import { cloneElement, type ReactElement } from "react";
import { EyeOffIcon, EyeIcon as EyeIC } from "lucide-react";

type FormProps<Schema extends ZodType<FieldValues, FieldValues>> = {
  schema: Schema;
  onSubmit: SubmitHandler<z.output<Schema>>;
  children: (props: {
    register: UseFormRegister<z.input<Schema>>;
    errors: FieldErrors<z.input<Schema>>;
    watch: UseFormWatch<z.input<Schema>>;
    state: FormState<z.input<Schema>>;
  }) => React.ReactNode;
  id?: string;
  className?: string;
};

export const Form = <Schema extends ZodType<FieldValues, FieldValues>>({
  schema,
  onSubmit,
  children,
  id,
  className,
}: FormProps<Schema>) => {
  const methods = useForm<z.input<Schema>, unknown, z.output<Schema>>({
    resolver: zodResolver(schema),
    criteriaMode: "all",
    mode: "onBlur",
  });

  return (
    <FormProvider {...methods}>
      <form
        noValidate
        id={id}
        className={className}
        onSubmit={methods.handleSubmit(onSubmit)}
      >
        {children({
          register: methods.register,
          errors: methods.formState.errors,
          watch: methods.watch,
          state: methods.formState,
        })}
      </form>
    </FormProvider>
  );
};

type FormFieldProps = {
  label: string;
  error?: FieldError;
  children: ReactElement<{
    id?: string;
    "aria-invalid"?: boolean;
    "aria-describedby"?: string;
  }>;
  action?: React.ReactNode;
};

export function FormField({ label, error, children, action }: FormFieldProps) {
  const generated = useId();
  const id = children.props.id ?? generated;
  return (
    <div className="grid gap-2">
      <div className="flex items-center justify-between">
        <Label htmlFor={id}>{label}</Label>
        {action}
      </div>
      {cloneElement(children, {
        id,
        "aria-invalid": !!error,
        "aria-describedby": error
          ? id + "-error"
          : children.props["aria-describedby"],
      })}
      {error?.message && (
        <p role="alert" id={id + "-error"} className="text-sm text-destructive">
          {error.message}
        </p>
      )}
    </div>
  );
}

export function PasswordFormField({
  showPassword,
  setShowPassword,
  ...props
}: FormFieldProps & {
  showPassword: boolean;
  setShowPassword: (state: boolean) => void;
}) {
  const Icon = showPassword ? EyeOffIcon : EyeIC;
  return (
    <FormField
      {...props}
      action={
        <button
          type="button"
          className="flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-primary"
          onClick={() => setShowPassword(!showPassword)}
        >
          <Icon className="size-4" />
          {showPassword ? "Hide" : "Show"}
        </button>
      }
    />
  );
}
