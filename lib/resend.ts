"use server";
import { Resend } from "resend";

import { serverEnv } from "./env";

export async function getResendClient() {
  return new Resend(serverEnv.RESEND_API_KEY);
}
