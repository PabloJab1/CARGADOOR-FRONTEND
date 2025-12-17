import {
  ShowcaseSection,
  SignInLayout,
  SignInSection,
} from "@/components/sign-in";
import useAuthStore from "@/stores/auth/useAuthStore";
import { createFileRoute } from "@tanstack/react-router";
import { useEffect } from "react";

export const Route = createFileRoute("/(public)/sign-in/")({
  component: SignInPageComponent,
});

function SignInPageComponent() {
  const logout = useAuthStore((state) => state.logout);

  useEffect(() => {
    logout();
  }, []);
  return (
    <SignInLayout>
      <ShowcaseSection />
      <SignInSection />
    </SignInLayout>
  );
}
