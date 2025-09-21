"use client";
import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import Nav from "./nav";

export default function NavClient() {
  const [session, setSession] = useState<any>(null);
  useEffect(() => {
    const client = createClient();
    client.auth.getSession().then(({ data }) => {
      setSession(data.session);
    });
    const { data: { subscription } } = client.auth.onAuthStateChange((_event, session) => {
      setSession(session);
    });
    return () => subscription.unsubscribe();
  }, []);
  if (!session) return null;
  return <Nav />;
}
