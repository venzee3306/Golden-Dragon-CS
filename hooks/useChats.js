"use client";

import { useState, useEffect, useCallback } from "react";
import { fetchChats, incomingChatMessages } from "@/lib/mock-data";

export function useChats() {
  const [chats, setChats] = useState([]);
  const [selectedId, setSelectedId] = useState(null);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    setLoading(true);
    const data = await fetchChats();
    setChats(data);
    if (!selectedId && data.length) setSelectedId(data[0].id);
    setLoading(false);
  }, [selectedId]);

  useEffect(() => {
    load();
  }, []);

  const selectedChat = chats.find((c) => c.id === selectedId);

  const appendMessage = useCallback((chatId, message) => {
    setChats((prev) =>
      prev.map((c) =>
        c.id === chatId ? { ...c, messages: [...c.messages, message] } : c
      )
    );
  }, []);

  const sendAgentMessage = useCallback(
    (text) => {
      if (!selectedId) return;
      appendMessage(selectedId, {
        id: `msg-${Date.now()}`,
        sender: "agent",
        text,
        at: new Date().toISOString(),
      });
    },
    [selectedId, appendMessage]
  );

  useEffect(() => {
    if (!selectedId) return;
    const interval = setInterval(() => {
      const text = incomingChatMessages[Math.floor(Math.random() * incomingChatMessages.length)];
      appendMessage(selectedId, {
        id: `msg-${Date.now()}`,
        sender: "player",
        text,
        at: new Date().toISOString(),
      });
    }, 4000 + Math.random() * 2000);
    return () => clearInterval(interval);
  }, [selectedId, appendMessage]);

  return {
    chats,
    loading,
    selectedId,
    setSelectedId,
    selectedChat,
    sendAgentMessage,
  };
}
