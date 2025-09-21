"use client";
import { useEffect, useState } from "react";
import { apiWithAuth } from "@/lib/api";

export default function ClientMe() {
  const [me, setMe] = useState<any>(null);
  const [err, setErr] = useState<string | null>(null);

  useEffect(() => {
    apiWithAuth("/users-secure/me")
      .then(setMe)
      .catch((e) => setErr(e.message));
  }, []);

  return (
    <div className="rounded-2xl border bg-white p-4">
      <h2 className="font-semibold mb-2">Vérification API sécurisée</h2>
      {!me && !err && <p className="text-slate-600 text-sm">Chargement…</p>}
      {err && <p className="text-red-600 text-sm">Erreur: {err}</p>}
      {me && (
        <pre className="text-xs bg-slate-50 p-3 rounded-xl overflow-x-auto">
{JSON.stringify(me, null, 2)}
        </pre>
      )}
    </div>
  );
}
