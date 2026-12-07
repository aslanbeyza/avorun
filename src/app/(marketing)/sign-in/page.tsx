import type { Metadata } from "next";
import { LogoMark } from "@/components/brand/logo";
import { ButtonLink } from "@/components/ui/button";

export const metadata: Metadata = { title: "Sign in" };

export default function SignInPage() {
  return (
    <section className="mx-auto flex max-w-md flex-col items-center px-5 py-24 text-center">
      <LogoMark className="size-12" />
      <h1 className="mt-6 text-2xl font-semibold tracking-tight">Sign in to Avorun</h1>
      <p className="mt-2 text-muted">
        Authentication isn&apos;t part of this demo. Continue as the demo user to explore the dashboard.
      </p>
      <ButtonLink href="/dashboard" size="lg" className="mt-8 w-full">
        Continue as demo user
      </ButtonLink>
    </section>
  );
}
