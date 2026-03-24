"use client";

import { FormEvent, useState } from "react";
import { signIn } from "next-auth/react";
import { Button } from "@/components/ui/button";

export default function LoginPage() {
  const [email, setEmail] = useState("Suraj@9205254267");
  const [password, setPassword] = useState("S@234ninja");

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    await signIn("credentials", { email, password, callbackUrl: "/admin" });
  }

  return (
    <main className="grid min-h-screen place-content-center p-4">
      <form onSubmit={onSubmit} className="glass w-full max-w-sm space-y-3 rounded-xl p-5">
        <h1 className="text-xl font-semibold">Developer Login</h1>
        <input className="w-full rounded bg-black/40 px-2 py-2" value={email} onChange={(e) => setEmail(e.target.value)} />
        <input type="password" className="w-full rounded bg-black/40 px-2 py-2" value={password} onChange={(e) => setPassword(e.target.value)} />
        <Button type="submit" className="w-full">Sign in</Button>
      </form>
    </main>
  );
}
