import React, { Suspense } from "react";
import { LoginForm } from "@/components/auth/LoginForm";
import { BrandedSpinner } from "@/components/StudioSkeleton";

export default function SigninPage() {
  return (
    <Suspense fallback={<BrandedSpinner label="Loading login..." />}>
      <LoginForm />
    </Suspense>
  );
}
