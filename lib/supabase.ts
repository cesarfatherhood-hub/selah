import AsyncStorage from "@react-native-async-storage/async-storage";
import { createClient } from "@supabase/supabase-js";
import { Platform } from "react-native";

// ─── Replace these with your actual Supabase project values ───────────────────
const SUPABASE_URL = "https://dljvwxbqjyubdogtujhc.supabase.co";
const SUPABASE_ANON_KEY =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImRsanZ3eGJxanl1YmRvZ3R1amhjIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzIxMTM4MDIsImV4cCI6MjA4NzY4OTgwMn0._nxPebN9QSf_jGVXiOq3qtWtLevIOyZqVUzepw3d4OI";
// ─────────────────────────────────────────────────────────────────────────────

/*
 * A storage adapter that falls back to in-memory storage on web,
 * since AsyncStorage is only available on native platforms.
 */
const storage =
  Platform.OS !== "web"
    ? AsyncStorage
    : {
        // Minimal in-memory fallback for web (swap with localStorage if preferred)
        store: new Map<string, string>(),
        getItem(key: string) {
          return Promise.resolve(this.store.get(key) ?? null);
        },
        setItem(key: string, value: string) {
          this.store.set(key, value);
          return Promise.resolve();
        },
        removeItem(key: string) {
          this.store.delete(key);
          return Promise.resolve();
        },
      };

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
  auth: {
    /**
     * Use AsyncStorage so the user session survives app restarts.
     * On web, the in-memory fallback above is used instead.
     */
    storage,
    autoRefreshToken: true,
    persistSession: true,
    /**
     * Set to false for Expo / React Native.
     * Supabase's browser-based OAuth detection doesn't apply here;
     * deep-link handling is managed by Expo Router instead.
     */
    detectSessionInUrl: false,
  },
});
