"use server";
import { clientEnv } from "@/lib/env";
import { createServiceRoleClient } from "@/lib/supabase/server";

const version = clientEnv.NEXT_PUBLIC_VERSION;

/**
 * Gets selected Widget instance for the user.
 * @returns The selected Widget instance.
 */
export async function getWidget(id: string) {
  const supabase = await createServiceRoleClient();
  const { data: widgetData, error: widgetError } = await supabase
    .schema(version)
    .from("widgets")
    .select("*")
    .eq("id", id)
    .single();

  if (widgetError) {
    throw new Error(widgetError.message);
  }

  return widgetData;
}
