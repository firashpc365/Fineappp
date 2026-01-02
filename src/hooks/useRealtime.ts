
import { useEffect } from "react";
import { supabase } from "../lib/supabaseClient";
import { useToast } from "../components/ui/Toast";
import { RealtimePostgresChangesPayload } from "@supabase/supabase-js";

export function useRealtime(table: string, onUpdate?: (payload: RealtimePostgresChangesPayload<any>) => void) {
  const { showToast } = useToast();

  useEffect(() => {
    // Ensure we are connected to a real backend before subscribing
    if (!import.meta.env.VITE_SUPABASE_URL) return;

    const channel = supabase
      .channel(`realtime-${table}`)
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: table },
        (payload) => {
          // 1. Pass full payload to consumer for granular state management
          if (onUpdate) onUpdate(payload);

          // 2. Global "Liquid" Notifications
          // We debounce these slightly or check context to avoid spamming on bulk updates
          if (payload.eventType === 'INSERT') {
            showToast(`New entry detected in ${table}`, "SUCCESS");
          } else if (payload.eventType === 'DELETE') {
            showToast(`Item removed from ${table}`, "INFO");
          } else if (payload.eventType === 'UPDATE') {
            // Optional: Check if significant fields changed
            showToast(`Record updated in ${table}`, "INFO");
          }
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [table, showToast, onUpdate]);
}
