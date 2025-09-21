"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { Auth } from "@supabase/auth-ui-react";
import { ThemeSupa } from "@supabase/auth-ui-shared";

const supabase = createClient();

export default function LoginPage() {
  const router = useRouter();

  useEffect(() => {
    console.log("[LoginPage] Composant monté");
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event, session) => {
      console.log("[LoginPage] Auth event:", event);
      console.log("[LoginPage] Session:", session);
      if (event === "SIGNED_IN") router.replace("/dashboard");
      if (event === "INITIAL_SESSION" && session) router.replace("/dashboard");
    });
    return () => subscription.unsubscribe();
  }, [router]);

  return (
    <div className="bg-background flex min-h-svh flex-col items-center justify-center gap-6 p-6 md:p-10">
      <div className="w-full max-w-sm">
        <a href="#" className="flex items-center gap-2 self-center font-medium">
          <div className="bg-primary text-primary-foreground flex size-6 items-center justify-center rounded-md">
            {/* <GalleryVerticalEnd className="size-4" /> */}
          </div>
          AlertForge.
        </a>
        <Auth
          supabaseClient={supabase}
          appearance={{ theme: ThemeSupa }}
          providers={["google", "github"]}
          localization={{
            variables: { sign_in: { email_label: "Email" } },
          }}
          redirectTo={
            typeof window !== "undefined"
              ? `${window.location.origin}/auth/callback`
              : undefined
          }
        />
      </div>
    </div>
  );
}
