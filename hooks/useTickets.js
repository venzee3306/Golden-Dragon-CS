"use client";

import { useState, useEffect, useCallback } from "react";
import { fetchTickets, fetchTicketById } from "@/lib/mock-data";

export function useTickets() {
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    setLoading(true);
    const data = await fetchTickets();
    setTickets(data);
    setLoading(false);
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  return { tickets, loading, reload: load };
}

export function useTicket(id) {
  const [ticket, setTicket] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;
    setLoading(true);
    fetchTicketById(id).then((data) => {
      setTicket(data);
      setLoading(false);
    });
  }, [id]);

  return { ticket, loading, setTicket };
}
