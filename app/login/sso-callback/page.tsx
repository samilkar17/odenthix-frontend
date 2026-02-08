import { AuthenticateWithRedirectCallback } from "@clerk/nextjs";

export default function SSOCallbackPage() {
  return (
    <div className="flex min-h-svh flex-col items-center justify-center gap-4">
      {/* Requerido por Clerk para bot protection en flujos OAuth/custom */}
      <div id="clerk-captcha" data-cl-theme="auto" data-cl-language="es" />
      <AuthenticateWithRedirectCallback afterSignInUrl="/dashboard" />
    </div>
  );
}
