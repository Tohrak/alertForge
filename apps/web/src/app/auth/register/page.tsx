"use client";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { createClient } from "@/lib/supabase/client";
import { Auth } from "@supabase/auth-ui-react";
import { ThemeSupa } from "@supabase/auth-ui-shared";

const supabase = createClient();

export default function RegisterPage() {
  const router = useRouter();

  useEffect(() => {
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event) => {
      if (event === "SIGNED_IN") router.replace("/dashboard");
    });
    return () => subscription.unsubscribe();
  }, [router]);

  return (
    <main className="min-h-screen grid place-items-center p-6">
      <div className="w-full max-w-md rounded-2xl border p-6 bg-white">
        <h1 className="text-2xl font-bold mb-4">Créer un compte</h1>
        <Auth
          supabaseClient={supabase}
          appearance={{ theme: ThemeSupa }}
          view="sign_up"
          providers={["google", "github"]}
          localization={{ variables: { sign_up: { email_label: "Email" } } }}
          redirectTo="/auth/callback"
        />
        <p className="text-sm text-slate-600 mt-3">
          Déjà inscrit ?{" "}
          <a className="underline" href="/auth/login">Se connecter</a>
        </p>
      </div>
    </main>
  );
}
