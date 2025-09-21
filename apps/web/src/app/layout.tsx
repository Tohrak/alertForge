import type { Metadata } from "next";
import dynamic from "next/dynamic";
import NavClient from "@/components/nav-client";
import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import { Toaster } from "sonner";
import "@/app/globals.css";

export const metadata: Metadata = {
  title: "NotifBoost",
  description: "Inbox unifiée pour créateurs & PME",
};

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const supabase = createClient();
  const { data: { session } } = await (await supabase).auth.getSession();
  // if (!session) redirect("/auth/login");
  console.log("Session in layout:", session);

  return (
    <html lang="fr">
      <body className="bg-slate-50">
        <main className="max-w-6xl mx-auto p-6">{children}</main>
        <Toaster />
      </body>
    </html>
  );
}
