import type messages from "@/messages/en";

import type { routing } from "./routing";

// Types every translation call: a missing or misspelt key fails the build.
declare module "next-intl" {
  interface AppConfig {
    Locale: (typeof routing.locales)[number];
    Messages: typeof messages;
  }
}
