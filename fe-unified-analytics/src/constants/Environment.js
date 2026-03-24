export const ACCOUNTS_APP_URL = import.meta.env.UA_ACCOUNTS_APP_URL || "http://localhost:4300";
export const LOOKER_URL = import.meta.env.UA_LOOKER_URL || "";
export const MIXPANEL_TOKEN = import.meta.env.UA_MIXPANEL_TOKEN || "";
export const CLOUDFRONT_URL =
  import.meta.env.UA_CLOUDFRONT_URL || "https://doltff1luzi93.cloudfront.net";
export const HOST_URL = import.meta.env.UA_HOST_URL || "";
export const MAINTENANCE_MODE = import.meta.env.UA_MAINTENANCE === "true";
export const SENTRY_DSN = import.meta.env.UA_SENTRY_DSN || "";
export const SENTRY_ENVIRONMENT = import.meta.env.UA_SENTRY_ENVIRONMENT || "";
export const SENTRY_RELEASE = import.meta.env.UA_SENTRY_RELEASE;
export const CONVERSATIONAL_BOT_ID = import.meta.env.UA_CONVERSATIONAL_BOT_ID || "";
