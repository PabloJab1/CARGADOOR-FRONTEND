import { Button } from "@/components/ui/button";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import signInFormSchema from "@/schemas/forms/sign-in/sign-in.schema";
import { authService } from "@/services/auth/auth.service";
import useAuthStore from "@/stores/auth/useAuthStore";
import { useForm } from "@tanstack/react-form";
import { useNavigate } from "@tanstack/react-router";
import { toast } from "sonner";

const SignInSection = () => {
  const authStore = useAuthStore((s) => s);
  const navigate = useNavigate();

  const form = useForm({
    defaultValues: {
      email: "",
      password: "",
    },
    validators: {
      onSubmit: signInFormSchema,
      onChange: signInFormSchema,
    },
    onSubmit: async ({ value }) => {
      try {
        const { data } = await authService.signIn(value);
        authStore.setUser(data.user);
        authStore.setBearerToken(data.bearerToken);

        toast.success("Signed in", {
          duration: 1000,
          description: "Signed in successfully",
        });

        navigate({ to: "/users" });
      } catch (error) {
        toast.error("Failed to sign in", { duration: 1000 });
      }
    },
  });

  const signInField = (type: "email" | "password") => {
    return (
      <form.Field
        name={type}
        children={(field) => {
          const isInvalid =
            field.state.meta.isTouched && !field.state.meta.isValid;
          return (
            <Field data-invalid={isInvalid}>
              <FieldLabel htmlFor={field.name}>
                {type === "email" ? "Email" : "Password"}
              </FieldLabel>
              <Input
                id={field.name}
                type={type}
                name={field.name}
                value={field.state.value}
                onBlur={field.handleBlur}
                onChange={(e) => field.handleChange(e.target.value)}
                aria-invalid={isInvalid}
                placeholder={
                  type === "email"
                    ? "admin@cargadoor.com"
                    : "Enter your password"
                }
                autoComplete="off"
              />
              {isInvalid && <FieldError errors={field.state.meta.errors} />}
            </Field>
          );
        }}
      />
    );
  };

  return (
    <div className="p-6 w-full border-l bg-background rounded-tr-xl flex items-center justify-center">
      <div className="w-[50%]">
        <h4 className="text-center scroll-m-20 text-xl font-semibold tracking-tight">
          Sign in your account
        </h4>
        <form
          id="sign-in-form"
          onSubmit={(e) => {
            e.preventDefault();
            form.handleSubmit();
          }}
        >
          <FieldGroup className="gap-4">
            {signInField("email")}
            {signInField("password")}
            <Button type="submit" form="sign-in-form">
              Sign in
            </Button>
          </FieldGroup>
        </form>
      </div>
    </div>
  );
};

export default SignInSection;
