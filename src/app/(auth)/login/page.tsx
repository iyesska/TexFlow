import type { Metadata } from "next";
import { Suspense } from "react";

import { Skeleton } from "@/components/ui/skeleton";
import { SignInForm } from "@/features/account/components/account-forms";
import { AccountHeading } from "@/features/account/components/account-heading";
import { offersGitHub } from "@/server/auth";

export const metadata: Metadata = { title: "Iniciar sesión" };

/** Where to go once signed in, read from the request so the form is in the HTML. */
async function FormForRequest({
  searchParams,
}: Pick<PageProps<"/login">, "searchParams">) {
  const params = await searchParams;
  const asked = params.next ?? params.callbackUrl;
  const next = typeof asked === "string" ? asked : "";

  return <SignInForm offersGitHub={offersGitHub} next={next} />;
}

function FormSkeleton() {
  return (
    <div aria-hidden="true" className="grid gap-5">
      <Skeleton className="h-9 w-full" />
      <div className="grid gap-4">
        <Skeleton className="h-[4.25rem] w-full" />
        <Skeleton className="h-[4.25rem] w-full" />
        <Skeleton className="h-9 w-full" />
      </div>
    </div>
  );
}

export default function SignInPage({ searchParams }: PageProps<"/login">) {
  return (
    <>
      <AccountHeading
        title="Inicia sesión"
        description="Tus documentos te esperan donde los dejaste."
      />
      <Suspense fallback={<FormSkeleton />}>
        <FormForRequest searchParams={searchParams} />
      </Suspense>
    </>
  );
}
