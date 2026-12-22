import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button, Input, Link, PasswordInput, toast } from "kodajetic";
import { errorMessage } from "../../api/client";
import { useAppDispatch } from "../../redux/hooks";
import { register as registerUser } from "../../redux/auth/operations";
import RouterLink from "../RouterLink/RouterLink";
import FieldError from "./FieldError";
import { registrationSchema } from "./schemas";
import type { RegistrationValues } from "./schemas";

export default function FormRegistration() {
  const dispatch = useAppDispatch();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RegistrationValues>({
    resolver: zodResolver(registrationSchema),
  });

  const onSubmit = async (values: RegistrationValues) => {
    try {
      await dispatch(registerUser(values)).unwrap();
    } catch (error) {
      toast({
        intent: "danger",
        title: "Could not register",
        description: errorMessage(error),
      });
    }
  };

  return (
    <form data-kj-field="filled" noValidate onSubmit={handleSubmit(onSubmit)}>
      <div className="flex flex-col gap-10 max-w-470 min-h-200 tablet:gap-15 tablet:min-h-260">
        <Input
          className="min-h-45 tablet:min-h-50"
          prefix="Name:"
          aria-label="Name"
          autoComplete="name"
          placeholder="Your name"
          status={errors.name ? "error" : undefined}
          aria-invalid={errors.name ? true : undefined}
          aria-describedby={errors.name ? "registration-name-error" : undefined}
          {...register("name")}
        />
        <FieldError id="registration-name-error" error={errors.name} />
        <Input
          className="min-h-45 tablet:min-h-50"
          type="email"
          prefix="Mail:"
          aria-label="Mail"
          autoComplete="email"
          placeholder="Your@email.com"
          status={errors.email ? "error" : undefined}
          aria-invalid={errors.email ? true : undefined}
          aria-describedby={
            errors.email ? "registration-email-error" : undefined
          }
          {...register("email")}
        />
        <FieldError id="registration-email-error" error={errors.email} />
        <PasswordInput
          className="min-h-45 tablet:min-h-50"
          prefix="Password:"
          aria-label="Password"
          aria-describedby={
            errors.password ? "registration-password-error" : "password-hint"
          }
          autoComplete="new-password"
          placeholder="Yourpasswordhere"
          status={errors.password ? "error" : undefined}
          aria-invalid={errors.password ? true : undefined}
          {...register("password")}
        />
        {errors.password ? (
          <FieldError
            id="registration-password-error"
            error={errors.password}
          />
        ) : (
          <p id="password-hint" className="ms-15 ink-soft type-caption">
            At least 7 characters
          </p>
        )}
      </div>
      <div className="flex flex-wrap items-center gap-10 tablet:gap-20">
        <Button
          type="submit"
          intent="invert"
          disabled={isSubmitting}
          className="shape-pill min-w-120 px-10 weight-bold tablet:min-w-165 tablet:min-h-50 tablet:px-50 tablet:type-label-lg tablet:weight-bold"
        >
          {isSubmitting ? "Registering…" : "Registration"}
        </Button>
        <Link
          as={RouterLink}
          href="/login"
          className="type-caption weight-medium tablet:type-label-md ink-soft hover:ink-strong"
        >
          Already have an account?
        </Link>
      </div>
    </form>
  );
}
