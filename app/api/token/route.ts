import {
  AccessToken,
  RoomConfiguration,
  type AccessTokenOptions,
  type VideoGrant,
} from "livekit-server-sdk";
import { NextRequest, NextResponse } from "next/server";

import { serverEnv } from "@/lib/env";
import { buildRoomName } from "@/lib/livekit/room";

type ConnectionDetails = {
  serverUrl: string;
  roomName: string;
  participantName: string;
  participantToken: string;
};

const API_KEY = serverEnv.LIVEKIT_API_KEY;
const API_SECRET = serverEnv.LIVEKIT_API_SECRET;
const LIVEKIT_URL = serverEnv.LIVEKIT_URL;

export async function POST(req: NextRequest) {
  try {
    // Parse configuration from request body
    const body = await req.json();
    const widgetId: string = body?.widget_id;
    if (!widgetId) {
      throw new Error("widget_id is required");
    }

    // Prefer the phone number sent explicitly by the client over the cookie:
    // it's already in client memory, and cookies can be blocked (privacy
    // extensions, browser tracking protection, etc.) even on a first-party page.
    const phoneNumber: string | undefined =
      body?.phone_number ?? req.cookies.get("phone_number")?.value;
    if (!phoneNumber) {
      return NextResponse.json(
        { error: "Phone number not found" },
        { status: 422 },
      );
    }

    // Get agent name from request body or use default
    const agentName: string =
      body?.room_config?.agents?.[0]?.agent_name ??
      serverEnv.LIVEKIT_AGENT_NAME;

    // Build room name from widget ID and phone number
    const roomName = buildRoomName({ phoneNumber });

    // Generate participant token with random identity
    const participantName = "user";
    const participantIdentity = `liveDemoUser_${phoneNumber}_${Math.floor(Math.random() * 10_000)}`;
    const participantToken = await createParticipantToken({
      userInfo: { identity: participantIdentity, name: participantName },
      roomName,
      agentName,
      agentMetadata: `{"widget_id": "${widgetId}"}`,
    });

    // Return connection details
    const data: ConnectionDetails = {
      serverUrl: LIVEKIT_URL,
      roomName,
      participantToken: participantToken,
      participantName,
    };
    const headers = new Headers({
      "Cache-Control": "no-store",
    });
    return NextResponse.json(data, { headers });
  } catch (error) {
    if (error instanceof Error) {
      console.error(error);
      return new NextResponse(error.message, { status: 500 });
    }
  }
}

function createParticipantToken({
  userInfo,
  roomName,
  roomMetadata,
  agentName,
  agentMetadata,
}: {
  userInfo: AccessTokenOptions;
  roomName: string;
  roomMetadata?: string;
  agentName?: string;
  agentMetadata?: string;
}): Promise<string> {
  const at = new AccessToken(API_KEY, API_SECRET, {
    ...userInfo,
    ttl: "30m",
  });
  const grant: VideoGrant = {
    room: roomName,
    roomJoin: true,
    canPublish: true,
    canPublishData: true,
    canSubscribe: true,
  };
  at.addGrant(grant);

  if (agentName) {
    at.roomConfig = new RoomConfiguration({
      agents: [{ agentName, metadata: agentMetadata }],
      metadata: roomMetadata,
    });
  }

  return at.toJwt();
}
