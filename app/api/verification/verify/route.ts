import { NextRequest, NextResponse } from "next/server";

import { getClientIp } from "@/lib/client-ip";
import validate from "@/lib/data";
import { serverEnv } from "@/lib/env";
import { VerificationCheckSchema } from "@/models/Verification";
import { RequestError, catchRequestError } from "@/types/server.types";

// Environment variables
const url = serverEnv.API_URL;
const serviceKey = serverEnv.SUPABASE_SECRET_KEY;

export async function POST(req: NextRequest): Promise<NextResponse> {
  try {
    // Create URL for the external API request
    const apiUrl = `${url}/verification/verify`;

    // Get payload
    const payload = await req.json();

    // Validate payload
    const { validData, error } = validate(VerificationCheckSchema, payload);
    if (!validData || error) {
      return NextResponse.json({ error: error }, { status: 400 });
    }

    // Forward the visitor's IP so the API rate limits them, not this server
    const clientIp = getClientIp(req);

    // Post data to the external API
    const response = await fetch(`${apiUrl}`, {
      method: "POST",
      headers: {
        "X-Service-Key": serviceKey,
        ...(clientIp && { "X-Client-IP": clientIp }),
        "Content-Type": "application/json",
      },
      body: JSON.stringify(validData),
    });
    const responseData = await response.json();

    // Check if the response status is OK (2xx)
    if (!response.ok) {
      const { detail: errorDetails } = responseData; // Error details
      throw new RequestError(
        "Unable to sent verification code",
        response.status,
        errorDetails,
      );
    }
    return NextResponse.json(responseData);
  } catch (err) {
    const { error } = catchRequestError(err);
    return NextResponse.json({ error: error }, { status: error.code });
  }
}
