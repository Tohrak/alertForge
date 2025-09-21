"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

const supabase = createClient();

const API_BASE = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3001";

export default function Callback() {
  console.log("[ROOT middleware] Executed");
  const router = useRouter();

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      if (data.session) {
        fetch(`${API_BASE}/users`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
            email: data.session.user.email,
            name: data.session.user.user_metadata?.name || null,
            // Ajoute d'autres champs si besoin
            }),
        });
        router.replace("/dashboard");
      } else {
        router.replace("/auth/login");
      }
    });
  }, [router, supabase]);

  return <div>Connexion en cours...</div>;
}