"use client";

import { useState, useMemo } from "react";
import { Input } from "@/components/ui/input";
import { Search, Copy } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";

export function KnowledgeView({ articles }) {
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    const q = search.toLowerCase().trim();
    if (!q) return articles;
    return articles.filter(
      (a) =>
        a.title.toLowerCase().includes(q) ||
        a.content.toLowerCase().includes(q) ||
        a.tags.some((t) => t.includes(q))
    );
  }, [articles, search]);

  function copyContent(text) {
    navigator.clipboard.writeText(text);
    toast.success("Copied to clipboard");
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Knowledge Base</h1>
        <p className="text-sm text-zinc-500">FAQs and canned responses for Golden Dragon</p>
      </div>

      <div className="relative max-w-lg">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-500" />
        <Input
          placeholder="Search articles, tags..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="pl-9 bg-zinc-900 border-amber-500/15"
        />
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {filtered.map((article) => (
          <div key={article.id} className="gd-card p-5 space-y-3">
            <div className="flex items-start justify-between gap-2">
              <div>
                <Badge variant="outline" className="text-xs border-amber-500/30 text-amber-400 mb-2">
                  {article.category}
                </Badge>
                <h3 className="font-semibold">{article.title}</h3>
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => copyContent(article.content)}
                className="shrink-0 text-zinc-500 hover:text-amber-400"
              >
                <Copy className="h-4 w-4" />
              </Button>
            </div>
            <p className="text-sm text-zinc-400 leading-relaxed">{article.content}</p>
            <div className="flex flex-wrap gap-1">
              {article.tags.map((tag) => (
                <span key={tag} className="text-[10px] px-2 py-0.5 rounded bg-zinc-800 text-zinc-500">
                  #{tag}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
