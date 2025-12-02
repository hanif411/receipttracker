"use client";
import { createClient } from "@/src/lib/supabase/client";
import React, { useState } from "react";
import { toast } from "sonner";
import { Spinner } from "../ui/spinner";
import { useRouter } from "next/navigation";
import { Button } from "@/src/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/src/components/ui/card";
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@/src/components/ui/field";
import { Input } from "@/src/components/ui/input";
import Link from "next/link";

export function AuthForm({ isRegister = false }: { isRegister?: boolean }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    const supabase = createClient();
    setIsLoading(true);

    if (!email || !password) {
      toast.warning("Email dan Password wajib diisi!");
      return;
    }
    const method = isRegister
      ? async (credentials: { email: string; password: string }) => {
          return supabase.auth.signUp({
            email: credentials.email,
            password: credentials.password,
            options: {
              emailRedirectTo: `${window.location.origin}/dashboard`,
            },
          });
        }
      : async (credentials: { email: string; password: string }) => {
          return supabase.auth.signInWithPassword({
            email: credentials.email,
            password: credentials.password,
          });
        };

    const { data, error } = await method({ email, password });
    console.log(data, error);

    if (error) {
      toast.warning(`salah email atau password`);
      console.log(error);
    } else if (isRegister) {
      toast.info("registrasi berhasil silahkan login");
      router.push("/login");
    } else {
      toast.info("login berhasil");
      router.push("/dashboard");
    }

    setIsLoading(false);
  };

  return (
    <>
      <div className="flex w-full items-center justify-center ">
        <Card className="w-full max-w-sm mx-auto">
          <CardHeader>
            <CardTitle>{isRegister ? "Register" : "Login"}</CardTitle>
            <CardDescription>
              {isRegister
                ? "Buat akun baru Anda untuk mulai melacak pengeluaran."
                : "Masuk ke akun Anda untuk melanjutkan."}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleAuth} className="space-y-4">
              <FieldGroup>
                <Field>
                  <FieldLabel htmlFor="email">Email</FieldLabel>
                  <Input
                    id="email"
                    type="email"
                    placeholder="m@example.com"
                    value={email}
                    required
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </Field>
                <Field>
                  <div className="flex items-center">
                    <FieldLabel htmlFor="password">Password</FieldLabel>
                    <a
                      href="#"
                      className="ml-auto inline-block text-sm underline-offset-4 hover:underline text-primary">
                      {" "}
                      Forgot your password?
                    </a>
                  </div>
                  <Input
                    id="password"
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                </Field>
                <Field>
                  <Button type="submit" disabled={isLoading} className="w-full">
                    {isLoading ? (
                      <p className="flex items-center">
                        <Spinner className="w-4 h-4 mr-2" /> Loading
                      </p>
                    ) : isRegister ? (
                      "Register"
                    ) : (
                      "Login"
                    )}
                  </Button>
                </Field>
              </FieldGroup>
            </form>

            <FieldDescription className="mt-8 text-center text-sm">
              {isRegister ? (
                <>
                  Sudah punya akun?{" "}
                  <Link
                    href="/login"
                    className="font-medium text-primary hover:underline">
                    Login di sini
                  </Link>
                </>
              ) : (
                <>
                  Belum punya akun?{" "}
                  <Link
                    href="/register"
                    className="font-medium text-primary hover:underline">
                    Daftar
                  </Link>
                </>
              )}
            </FieldDescription>
          </CardContent>
        </Card>
      </div>
    </>
  );
}
