"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import LogoutButton from "./logout-button";
import { cn } from "@/lib/utils"; // optionnel si tu as un util cn, sinon remplace par template strings
import { Bell } from "lucide-react";

function Tab({ href, children }: { href: string; children: React.ReactNode }) {
  const pathname = usePathname();
  const active = pathname === href;
  return (
    <Link
      href={href}
      className={cn(
        "px-3 py-2 rounded-xl text-sm",
        active ? "bg-slate-900 text-white" : "hover:bg-slate-100 text-slate-700",
      )}
    >
      {children}
    </Link>
  );
}

export default function Nav() {
  return (
    <header className="border-b bg-gradient-to-r from-zinc-50 to-zinc-100 shadow-sm">
      <div className="max-w-6xl mx-auto h-16 px-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="font-semibold text-lg tracking-tight text-pink-600">AlertForge</span>
        </div>
        <nav className="flex items-center gap-2">
          <Button asChild variant="ghost" className="rounded-xl px-8 py-2 text-sm font-medium transition-colors">
            <Link href="/dashboard">Dashboard</Link>
          </Button>
          <Avatar>
            <AvatarImage
				className="AvatarImage"
				src="https://images.unsplash.com/photo-1492633423870-43d1cd2775eb?&w=128&h=128&dpr=2&q=80"
				alt="Colm Tuite"
			/>
            <AvatarFallback>
              <Bell className="h-5 w-5 text-indigo-600" />
            </AvatarFallback>
          </Avatar>
          <Button asChild variant="ghost" className="rounded-xl px-4 py-2 text-sm font-medium transition-colors">
            <Link href="/profile">Profile</Link>
          </Button>
        </nav>
        <LogoutButton />
      </div>
    </header>
  );
}
