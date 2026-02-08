"use client";

import * as React from "react";
import { useSignIn } from "@clerk/nextjs";
import { useRouter } from "next/navigation";
import type { EmailCodeFactor } from "@clerk/types";
import type { OAuthStrategy } from "@clerk/types";
import { isClerkAPIResponseError } from "@clerk/nextjs/errors";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldSeparator,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Google } from "@/components/ui/svgs/google";

export function LoginForm({
  className,
  ...props
}: React.ComponentProps<"div">) {
  const { isLoaded, signIn, setActive } = useSignIn();
  const router = useRouter();
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [code, setCode] = React.useState("");
  const [showEmailCode, setShowEmailCode] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const [isLoading, setIsLoading] = React.useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!isLoaded || !signIn) return;
    setIsLoading(true);
    try {
      const signInAttempt = await signIn.create({
        identifier: email,
        password,
      });
      if (signInAttempt.status === "complete") {
        await setActive({
          session: signInAttempt.createdSessionId,
          navigate: async ({ session }) => {
            if (session?.currentTask) return;
            router.push("/dashboard");
          },
        });
      } else if (signInAttempt.status === "needs_second_factor") {
        const emailCodeFactor = signInAttempt.supportedSecondFactors?.find(
          (factor): factor is EmailCodeFactor => factor.strategy === "email_code"
        );
        if (emailCodeFactor) {
          await signIn.prepareSecondFactor({
            strategy: "email_code",
            emailAddressId: emailCodeFactor.emailAddressId,
          });
          setShowEmailCode(true);
        }
      } else {
        setError("No se pudo completar el inicio de sesión.");
      }
    } catch (err) {
      if (isClerkAPIResponseError(err)) {
        setError(err.errors?.[0]?.longMessage ?? err.message ?? "Error al iniciar sesión");
      } else {
        setError("Error al iniciar sesión. Intenta de nuevo.");
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleEmailCode = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!isLoaded || !signIn) return;
    setIsLoading(true);
    try {
      const signInAttempt = await signIn.attemptSecondFactor({
        strategy: "email_code",
        code,
      });
      if (signInAttempt.status === "complete") {
        await setActive({
          session: signInAttempt.createdSessionId,
          navigate: async ({ session }) => {
            if (session?.currentTask) return;
            router.push("/dashboard");
          },
        });
      } else {
        setError("No se pudo completar la verificación.");
      }
    } catch (err) {
      if (isClerkAPIResponseError(err)) {
        setError(err.errors?.[0]?.longMessage ?? err.message ?? "Código inválido");
      } else {
        setError("Código inválido. Intenta de nuevo.");
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleClick = () => {
    if (!isLoaded || !signIn) return;
    setError(null);
    signIn
      .authenticateWithRedirect({
        strategy: "oauth_google" as OAuthStrategy,
        redirectUrl: "/login/sso-callback",
        redirectUrlComplete: "/dashboard",
      })
      .catch((err) => {
        if (isClerkAPIResponseError(err)) {
          setError(err.errors?.[0]?.longMessage ?? err.message ?? "Error con Google");
        } else {
          setError("Error al iniciar sesión con Google.");
        }
      });
  };

  if (!isLoaded) {
    return (
      <div className={cn("flex flex-col gap-6", className)} {...props}>
        <div className="flex flex-col items-center gap-1 text-center">
          <p className="text-muted-foreground text-sm">Cargando…</p>
        </div>
      </div>
    );
  }

  if (showEmailCode) {
    return (
      <div className={cn("flex flex-col gap-6", className)} {...props}>
        <form onSubmit={handleEmailCode}>
          <FieldGroup>
            <div className="flex flex-col items-center gap-1 text-center">
              <h1 className="text-2xl font-bold">Verifica tu correo</h1>
              <p className="text-muted-foreground text-sm text-balance">
                Te enviamos un código a tu correo electrónico
              </p>
            </div>
            {error && (
              <p className="text-destructive text-center text-sm" role="alert">
                {error}
              </p>
            )}
            <Field>
              <FieldLabel htmlFor="code">Código de verificación</FieldLabel>
              <Input
                id="code"
                type="text"
                inputMode="numeric"
                placeholder="123456"
                value={code}
                onChange={(e) => setCode(e.target.value)}
                required
              />
            </Field>
            <Field>
              <Button type="submit" className="w-full" disabled={isLoading}>
                {isLoading ? "Verificando…" : "Verificar"}
              </Button>
            </Field>
            <Field>
              <button
                type="button"
                onClick={() => {
                  setShowEmailCode(false);
                  setCode("");
                  setError(null);
                }}
                className="text-muted-foreground text-sm underline underline-offset-4 hover:text-foreground"
              >
                Volver al inicio de sesión
              </button>
            </Field>
          </FieldGroup>
        </form>
      </div>
    );
  }

  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      <form onSubmit={handleSubmit}>
        <FieldGroup>
          <div className="flex flex-col items-center gap-1 text-center">
            <h1 className="text-2xl font-bold">Inicia sesión en tu cuenta</h1>
            <p className="text-muted-foreground text-sm text-balance">
              Ingresa tu correo electrónico para iniciar sesión
            </p>
          </div>
          {error && (
            <p className="text-destructive text-center text-sm" role="alert">
              {error}
            </p>
          )}
          <Field>
            <FieldLabel htmlFor="email">Correo electrónico</FieldLabel>
            <Input
              id="email"
              type="email"
              placeholder="m@ejemplo.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </Field>
          <Field>
            <div className="flex items-center">
              <FieldLabel htmlFor="password">Contraseña</FieldLabel>
              <a
                href="#"
                className="ml-auto text-sm underline-offset-4 hover:underline"
              >
                ¿Olvidaste tu contraseña?
              </a>
            </div>
            <Input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </Field>
          {/* Requerido por Clerk para bot protection (Smart CAPTCHA) */}
          <div id="clerk-captcha" data-cl-theme="auto" data-cl-language="es" />
          <Field>
            <Button type="submit" className="w-full" disabled={isLoading}>
              {isLoading ? "Iniciando sesión…" : "Iniciar sesión"}
            </Button>
          </Field>
          <FieldSeparator>O continúa con</FieldSeparator>
          <Field>
            <Button
              variant="outline"
              type="button"
              className="w-full"
              onClick={handleGoogleClick}
              disabled={isLoading}
            >
              <Google />
              Iniciar sesión con Google
            </Button>
            <FieldDescription className="text-center">
              ¿No tienes una cuenta?{" "}
              <a href="#" className="underline underline-offset-4">
                Regístrate
              </a>
            </FieldDescription>
          </Field>
        </FieldGroup>
      </form>
    </div>
  );
}
