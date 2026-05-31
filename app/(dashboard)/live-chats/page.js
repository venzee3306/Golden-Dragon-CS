import { LiveChatsView } from "@/components/chats/LiveChatsView";

export const metadata = {
  title: "Live Chats | Golden Dragon CS",
};

export default function LiveChatsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Live Chats</h1>
        <p className="text-sm text-zinc-500">Active customer support sessions</p>
      </div>
      <LiveChatsView />
    </div>
  );
}
