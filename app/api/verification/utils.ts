import {
  VerificationCheck,
  VerificationCreate,
  VerificationResponse,
} from "@/models/Verification";
import { RequestError } from "@/types/server.types";

export async function sendVerification(
  payload: VerificationCreate,
): Promise<VerificationResponse> {
  const response = await fetch(`/api/verification`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });
  if (!response.ok) {
    const { error } = await response.json();
    throw new RequestError(error.message, response.status, error.details);
  }
  const data = await response.json();
  return data;
}

export async function checkVerification(
  payload: VerificationCheck,
): Promise<VerificationResponse> {
  const response = await fetch(`/api/verification/verify`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });
  if (!response.ok) {
    const { error } = await response.json();
    throw new RequestError(error.message, response.status, error.details);
  }
  const data = await response.json();
  return data;
}
