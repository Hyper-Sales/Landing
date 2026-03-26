import { createBrowserClient } from "@supabase/ssr";
import { clientEnv } from "../env";

const supabaseUrl = clientEnv.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = clientEnv.NEXT_PUBLIC_SUPABASE_ANON_KEY;

export const createClient = () => createBrowserClient(supabaseUrl, supabaseKey);
