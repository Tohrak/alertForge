import { createClient } from "@/lib/supabase/server";
import ClientMe from "./profile-client";

export default async function ProfilePage() {
  const supabase = createClient();
  const { data: { session } } = await (await supabase).auth.getSession();
  const user = session!.user;

  return (
    <section className="space-y-4">
      <div>
        <h1 className="text-2xl font-bold">Profile</h1>
        <p className="text-slate-600">Informations du compte</p>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <div className="rounded-2xl border bg-white p-4">
          <p className="text-sm text-slate-500 mb-2">Email</p>
          <p className="font-medium">{user.email}</p>
        </div>
        <div className="rounded-2xl border bg-white p-4">
          <p className="text-sm text-slate-500 mb-2">User ID</p>
          <p className="font-mono text-sm">{user.id}</p>
        </div>
      </div>

      <ClientMe />
    </section>
  );
}
