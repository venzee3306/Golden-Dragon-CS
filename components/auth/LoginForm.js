"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { AUTH_STORAGE_KEY, AGENT } from "@/lib/constants";
import { delay } from "@/lib/mock-data";
import { Loader2 } from "lucide-react";

export function LoginForm() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    if (!email.trim() || !password.trim()) {
      toast.error("Please enter email and password");
      return;
    }
    setLoading(true);
    await delay();
    localStorage.setItem(
      AUTH_STORAGE_KEY,
      JSON.stringify({ email, agent: AGENT.name, at: Date.now() })
    );
    toast.success("Welcome back to Golden Dragon CS");
    router.push("/dashboard");
    setLoading(false);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="space-y-2">
        <Label htmlFor="email" className="text-zinc-300">
          Email
        </Label>
        <Input
          id="email"
          type="email"
          placeholder="agent@goldendragon.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="bg-zinc-950 border-amber-500/20 focus-visible:ring-amber-400/40"
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor="password" className="text-zinc-300">
          Password
        </Label>
        <Input
          id="password"
          type="password"
          placeholder="••••••••"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="bg-zinc-950 border-amber-500/20 focus-visible:ring-amber-400/40"
        />
      </div>
      <Button
        type="submit"
        disabled={loading}
        className="w-full bg-amber-400 text-zinc-950 hover:bg-amber-300 font-semibold"
      >
        {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : "Sign In"}
      </Button>
    </form>
  );
}
