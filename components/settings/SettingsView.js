"use client";

import { AGENT } from "@/lib/constants";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

export function SettingsView() {
  function handleSave() {
    toast.success("Settings saved");
  }

  return (
    <div className="space-y-6 max-w-2xl">
      <div>
        <h1 className="text-2xl font-bold">Settings</h1>
        <p className="text-sm text-zinc-500">Agent preferences and notifications</p>
      </div>

      <div className="gd-card p-6 space-y-6">
        <div className="flex items-center gap-4">
          <Avatar className="h-16 w-16 border-2 border-amber-500/30">
            <AvatarFallback className="bg-amber-400/20 text-amber-400 text-lg font-bold">
              {AGENT.avatar}
            </AvatarFallback>
          </Avatar>
          <div>
            <p className="font-semibold text-lg">{AGENT.name}</p>
            <p className="text-sm text-zinc-500">{AGENT.role}</p>
          </div>
        </div>

        <div className="space-y-4">
          <div className="space-y-2">
            <Label>Display Name</Label>
            <Input defaultValue={AGENT.name} className="bg-zinc-950 border-amber-500/15" />
          </div>
          <div className="space-y-2">
            <Label>Email</Label>
            <Input defaultValue={AGENT.email} className="bg-zinc-950 border-amber-500/15" />
          </div>
        </div>
      </div>

      <div className="gd-card p-6 space-y-4">
        <h3 className="font-semibold">Notifications</h3>
        <div className="flex items-center justify-between">
          <Label htmlFor="ticket-notif">New ticket alerts</Label>
          <Switch id="ticket-notif" defaultChecked />
        </div>
        <div className="flex items-center justify-between">
          <Label htmlFor="chat-notif">Live chat queue alerts</Label>
          <Switch id="chat-notif" defaultChecked />
        </div>
        <div className="flex items-center justify-between">
          <Label htmlFor="urgent-notif">Urgent escalation alerts</Label>
          <Switch id="urgent-notif" defaultChecked />
        </div>
      </div>

      <div className="gd-card p-6 space-y-2">
        <h3 className="font-semibold">Appearance</h3>
        <p className="text-sm text-zinc-500">Golden Dragon CS uses premium dark theme (locked)</p>
      </div>

      <Button onClick={handleSave} className="bg-amber-400 text-zinc-950 hover:bg-amber-300">
        Save Changes
      </Button>
    </div>
  );
}
