"use server";
import { headers } from "next/headers";

import { getWidget } from "./widget";
import { getSessionId } from "@/lib/session";
import { createServiceRoleClient } from "@/lib/supabase/server";

const version = process.env.NEXT_PUBLIC_VERSION!;

/**
 * Creates a new WidgetSession.
 * @param data The widget session data.
 * @returns The created WidgetSession.
 */
export async function createWidgetSession(data: WidgetSessionCreate) {
  const session_id = await getSessionId();
  if (!session_id) {
    throw new Error("Session ID not found");
  }

  const supabase = await createServiceRoleClient();

  const { data: widgetSessionData, error: widgetSessionError } = await supabase
    .schema(version)
    .from("widget_sessions")
    .insert({ ...data, session_id })
    .select()
    .single();
  if (widgetSessionError) {
    throw new Error(widgetSessionError.message);
  }
  return widgetSessionData;
}

/**
 * Gets selected WidgetSession instance for the user.
 * @param session_id The session ID of the WidgetSession to retrieve.
 * @returns The selected WidgetSession instance.
 */
export async function getWidgetSession() {
  const session_id = await getSessionId();
  if (!session_id) {
    throw new Error("Session ID not found");
  }

  const supabase = await createServiceRoleClient();

  const { data: widgetSessionData, error: widgetSessionError } = await supabase
    .schema(version)
    .from("widget_sessions")
    .select("*")
    .eq("session_id", session_id)
    .single();

  if (widgetSessionError) {
    throw new Error(widgetSessionError.message);
  }

  return widgetSessionData;
}

/**
 * Updates an existing WidgetSession.
 * @param data The widget session data.
 * @returns The updated WidgetSession.
 */
export async function updateWidgetSession(data: WidgetSessionUpdate) {
  const session_id = await getSessionId();
  if (!session_id) {
    throw new Error("Session ID not found");
  }

  const supabase = await createServiceRoleClient();

  const { data: widgetSessionData, error: widgetSessionError } = await supabase
    .schema(version)
    .from("widget_sessions")
    .update(data)
    .eq("session_id", session_id)
    .select()
    .single();
  if (widgetSessionError) {
    throw new Error(widgetSessionError.message);
  }
  return widgetSessionData;
}

/**
 * Upserts a WidgetSession.
 * @param data The widget session data.
 * @returns The created or updated WidgetSession.
 */
export async function upsertWidgetSession(data: WidgetSessionCreate) {
  const session_id = await getSessionId();
  if (!session_id) {
    throw new Error("Session ID not found");
  }

  try {
    await getWidgetSession();
    return await updateWidgetSession(data);
  } catch (error) {
    return await createWidgetSession(data);
  }
}

/**
 * Deletes an existing WidgetSession.
 * @param session_id The session ID of the WidgetSession to delete.
 * @returns The deleted WidgetSession.
 */
export async function deleteWidgetSession() {
  const session_id = await getSessionId();
  if (!session_id) {
    throw new Error("Session ID not found");
  }

  const supabase = await createServiceRoleClient();
  const { data: widgetSessionData, error: widgetSessionError } = await supabase
    .schema(version)
    .from("widget_sessions")
    .delete()
    .eq("session_id", session_id);
  if (widgetSessionError) {
    throw new Error(widgetSessionError.message);
  }
  return widgetSessionData;
}

// Other
/**
 * Collects widget session data.
 * @param widget_id The widget ID.
 * @returns
 */
export async function collectWidgetSessionData(widget_id: string) {
  const headersStore = await headers();
  const widget = await getWidget(widget_id);

  const business_id = widget.business_id;
  const session_id = await getSessionId();

  if (!business_id || typeof business_id != "string") {
    throw new Error("Widget not found");
  }
  if (!session_id) {
    throw new Error("Session ID not found");
  }

  // Extract IP address (check various headers for proxied requests)
  const ip_address =
    headersStore.get("x-forwarded-for")?.split(",")[0].trim() ||
    headersStore.get("x-real-ip") ||
    headersStore.get("cf-connecting-ip") || // Cloudflare
    undefined;

  const user_agent = headersStore.get("user-agent") || undefined;

  const data: WidgetSessionCreate = {
    widget_id: widget_id,
    business_id: business_id,
    session_id: session_id,
    ip_address: ip_address,
    user_agent: user_agent,
  };
  return data;
}

/**
 * Get or create a client.
 * @param business_id - The business ID to save to.
 * @param phone_number - The phone number of the client.
 * @returns The client data.
 */
export async function getOrCreateClient(
  business_id: string,
  phone_number: string,
) {
  const supabase = await createServiceRoleClient();
  let clientData;

  // Get Client
  const response = await supabase
    .schema(version)
    .from("clients")
    .select("*")
    .eq("phone_number", phone_number)
    .eq("business_id", business_id)
    .single();
  const clientError = response.error;
  clientData = response.data;

  // Create Client
  if (!clientData || clientError) {
    const response = await supabase
      .schema(version)
      .from("clients")
      .insert({
        phone_number: phone_number,
        business_id: business_id,
      })
      .select("*")
      .single();
    const clientError = response.error;
    clientData = response.data;
    if (clientError) {
      throw new Error(clientError.message);
    }
    if (!clientData || !(typeof clientData.id === "string")) {
      throw new Error("Client data not found");
    }
  }
  return clientData;
}

/**
 * Updates an existing WidgetSession with a new client.
 * @param business_id The business ID to save to.
 * @param phone_number The phone number of the client.
 * @returns
 */
export async function updateWidgetSessionWithClient(
  business_id: string,
  phone_number: string,
) {
  const clientData = await getOrCreateClient(business_id, phone_number);
  return updateWidgetSession({ client_id: clientData.id });
}
