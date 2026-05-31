import { PlayersPageView } from "@/components/players/PlayersPageView";
import { fetchPlayers } from "@/lib/mock-data";

export const metadata = {
  title: "Players | Golden Dragon CS",
};

export default async function PlayersPage() {
  const players = await fetchPlayers();
  return <PlayersPageView initialPlayers={players} />;
}
