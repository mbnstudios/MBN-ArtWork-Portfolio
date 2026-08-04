import { createClient } from "@supabase/supabase-js";

export const SUPABASE_URL =
  import.meta.env.VITE_SUPABASE_URL ||
  "https://mwcyrumikxvebxquwwgn.supabase.co";

export const SUPABASE_ANON_KEY =
  import.meta.env.VITE_SUPABASE_ANON_KEY ||
  "sb_publishable_XXMu-gyD2hPRHAUv_U_9dA_pRuMJ11q";

export const BUCKET_NAME = "portfolio-images";

export const folderMapping = {
  basic: "Basic Edit",
  highend: "High End Edit",
  beforeafter: "Before & After",
};

export const supabase = createClient(
  SUPABASE_URL,
  SUPABASE_ANON_KEY
);