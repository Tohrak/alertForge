import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { API_BASE } from "@/lib/api";

export default async function Home() {
  const res = await fetch(`${API_BASE}/users`, { cache: "no-store" });
  const users = await res.json();
  return (
    <main className="min-h-screen grid place-items-center bg-slate-50 p-6">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            NotifBoost — UI Test <Badge>beta</Badge>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <Input placeholder="Votre email" />
          <div className="flex items-center justify-between">
            <span className="text-sm text-slate-600">Recevoir des alertes</span>
            <Switch defaultChecked />
          </div>
          <div className="flex gap-2">
            <Button>Continuer</Button>
            <Button variant="secondary">Annuler</Button>
          </div>
        </CardContent>
      </Card>
      <pre className="p-6">{JSON.stringify(users, null, 2)}</pre>
    </main>
  );
}
