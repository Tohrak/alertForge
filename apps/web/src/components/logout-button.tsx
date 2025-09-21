"use client";
import { Button } from "@/components/ui/button";
import { createClient } from "@/lib/supabase/client";

const supabase = createClient();

export default function LogoutButton() {
  return (
    <Button
      variant="secondary"
      className="rounded-xl"
      onClick={async () => {
        await supabase.auth.signOut();
        window.location.href = "/auth/login";
      }}
    >
      Se déconnecter
    </Button>
  );
}
