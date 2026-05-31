"use client";

import { useState, useMemo } from "react";
import { PlayerSearch } from "./PlayerSearch";
import { PlayersTable } from "./PlayersTable";

export function PlayersPageView({ initialPlayers }) {
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    const q = search.toLowerCase().trim();
    if (!q) return initialPlayers;
    return initialPlayers.filter(
      (p) =>
        p.id.toLowerCase().includes(q) ||
        p.name.toLowerCase().includes(q) ||
        p.email.toLowerCase().includes(q)
    );
  }, [initialPlayers, search]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Players</h1>
        <p className="text-sm text-zinc-500">Search and review player profiles</p>
      </div>
      <PlayerSearch value={search} onChange={setSearch} />
      <PlayersTable players={filtered} />
    </div>
  );
}
