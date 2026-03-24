"use client";

import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export function AdminPanel({ config, sources, dataSources, users }: any) {
  const [state, setState] = useState(config);
  const [disclaimer, setDisclaimer] = useState(config.disclaimer);
  const [sourceName, setSourceName] = useState("");

  async function saveConfig() {
    await fetch("/api/admin/config", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(state)
    });
    alert("Config saved");
  }

  async function saveDisclaimer() {
    await fetch("/api/admin/content", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ disclaimer })
    });
    alert("Content updated");
  }

  async function addSource() {
    await fetch("/api/admin/datasources", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: sourceName, kind: "news", baseUrl: "https://api.example.com", apiKey: "demo" })
    });
    alert("Data source added; refresh page.");
  }

  return (
    <main className="mx-auto max-w-7xl space-y-4 p-5">
      <h1 className="text-3xl font-bold">No-Code Admin Dashboard</h1>
      <p className="text-sm text-white/70">Manage content, AI weights, features, data sources, UI, users, and refresh controls.</p>

      <div className="grid gap-4 md:grid-cols-2">
        <Card className="space-y-2">
          <h2 className="font-semibold">AI Configuration</h2>
          {(["weightNews", "weightExperts", "weightSocial", "weightMarketData"] as const).map((k) => (
            <label key={k} className="block text-sm">{k}
              <input type="number" value={state[k]} onChange={(e) => setState({ ...state, [k]: Number(e.target.value) })} className="ml-2 rounded bg-black/40 px-2 py-1" />
            </label>
          ))}
          <Button onClick={saveConfig}>Save AI Config</Button>
        </Card>

        <Card className="space-y-2">
          <h2 className="font-semibold">Feature Control</h2>
          {(["predictionEnabled", "sentimentEnabled", "socialEnabled", "autoRefreshEnabled"] as const).map((k) => (
            <label key={k} className="flex items-center gap-2">
              <input type="checkbox" checked={state[k]} onChange={(e) => setState({ ...state, [k]: e.target.checked })} /> {k}
            </label>
          ))}
          <Button onClick={saveConfig}>Save Feature Flags</Button>
        </Card>

        <Card className="space-y-2">
          <h2 className="font-semibold">Content Management</h2>
          <textarea value={disclaimer} onChange={(e) => setDisclaimer(e.target.value)} className="w-full rounded bg-black/40 p-2" />
          <Button onClick={saveDisclaimer}>Update Disclaimer</Button>
        </Card>

        <Card className="space-y-2">
          <h2 className="font-semibold">Data Source Management</h2>
          <input value={sourceName} onChange={(e) => setSourceName(e.target.value)} placeholder="New source name" className="rounded bg-black/40 px-2 py-1" />
          <Button onClick={addSource}>Add Mock Source</Button>
          <ul className="text-xs text-white/70">{dataSources.map((d: any) => <li key={d.id}>{d.name} ({d.mode})</li>)}</ul>
        </Card>

        <Card>
          <h2 className="font-semibold">News Sources</h2>
          <ul className="text-xs text-white/70">{sources.map((s: any) => <li key={s.id}>{s.name} - {s.region}</li>)}</ul>
        </Card>

        <Card>
          <h2 className="font-semibold">User Management</h2>
          <ul className="text-xs text-white/70">{users.map((u: any) => <li key={u.id}>{u.email} ({u.role})</li>)}</ul>
        </Card>
      </div>
    </main>
  );
}
