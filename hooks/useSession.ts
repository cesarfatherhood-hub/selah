import { supabase } from "@/lib/supabase";
import { Session } from "@supabase/supabase-js";
import { useEffect, useState } from "react";

type SessionState = {
  session: Session | null;
  /** True while the initial session is being fetched from storage */
  loading: boolean;
};

/**
 * Returns the current Supabase session and a loading flag.
 *
 * - `loading: true`   → haven't checked storage yet (show splash / nothing)
 * - `loading: false, session: null` → unauthenticated
 * - `loading: false, session: Session` → authenticated
 */
export function useSession(): SessionState {
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // 1. Hydrate from AsyncStorage on mount
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setLoading(false);
    });

    // 2. Keep in sync with sign-in / sign-out / token refresh events
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
      // Loading is already false after the first getSession() resolves,
      // but guard here in case the listener fires before that promise does.
      setLoading(false);
    });

    return () => subscription.unsubscribe();
  }, []);

  return { session, loading };
}
