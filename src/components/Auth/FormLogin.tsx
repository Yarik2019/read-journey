import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button, Input, Link, PasswordInput, toast } from "kodajetic";
import { errorMessage } from "../../api/client";
import { useAppDispatch } from "../../redux/hooks";
import { logIn } from "../../redux/auth/operations";
import RouterLink from "../RouterLink/RouterLink";
import FieldError from "./FieldError";
import { loginSchema } from "./schemas";
import type { LoginValues } from "./schemas";

export default function FormLogin() {
  const dispatch = useAppDispatch();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginValues>({ resolver: zodResolver(loginSchema) });

  const onSubmit = async (values: LoginValues) => {
    try {
      await dispatch(logIn(values)).unwrap();
    } catch (error) {
      toast({
        intent: "danger",
        title: "Could not log in",
        description: errorMessage(error),
      });
    }
  };

  return (
    <form data-kj-field="filled" noValidate onSubmit={handleSubmit(onSubmit)}>
      <div className="flex flex-col gap-10 max-w-470 min-h-200 tablet:gap-15 tablet:min-h-260">
        <Input
          className="min-h-45 tablet:min-h-50"
          type="email"
          prefix="Mail:"
          aria-label="Mail"
          autoComplete="email"
          placeholder="Your@email.com"
          status={errors.email ? "error" : undefined}
          aria-invalid={errors.email ? true : undefined}
          aria-describedby={errors.email ? "login-email-error" : undefined}
          {...register("email")}
        />
        <FieldError id="login-email-error" error={errors.email} />
        <PasswordInput
          className="min-h-45 tablet:min-h-50"
          prefix="Password:"
          aria-label="Password"
          autoComplete="current-password"
          placeholder="Yourpasswordhere"
          status={errors.password ? "error" : undefined}
          aria-invalid={errors.password ? true : undefined}
          aria-describedby={
            errors.password ? "login-password-error" : undefined
          }
          {...register("password")}
        />
        <FieldError id="login-password-error" error={errors.password} />
      </div>
      <div className="flex flex-wrap items-center gap-10 tablet:gap-20">
        <Button
          type="submit"
          intent="invert"
          disabled={isSubmitting}
          className="shape-pill min-w-120 px-10 weight-bold tablet:min-w-165 tablet:min-h-50 tablet:px-50 tablet:type-label-lg tablet:weight-bold"
        >
          {isSubmitting ? "Logging in…" : "Log in"}
        </Button>
        <Link
          as={RouterLink}
          href="/registration"
          className="type-caption weight-medium tablet:type-label-md ink-soft hover:ink-strong"
        >
          Don’t have an account?
        </Link>
      </div>
    </form>
  );
}
