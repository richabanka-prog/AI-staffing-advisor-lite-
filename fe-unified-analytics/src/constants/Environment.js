export const ACCOUNTS_APP_URL = import.meta.env.UA_ACCOUNTS_APP_URL || ""
export const LOOKER_URL = import.meta.env.UA_LOOKER_URL || ""
export const MIXPANEL_TOKEN = import.meta.env.UA_MIXPANEL_TOKEN || ""
export const CLOUDFRONT_URL = import.meta.env.UA_CLOUDFRONT_URL || ""
export const HOST_URL = import.meta.env.UA_HOST_URL || ""
export const MAINTENANCE_MODE = import.meta.env.UA_MAINTENANCE === "true"
export const SENTRY_DSN = import.meta.env.UA_SENTRY_DSN || ""
export const SENTRY_ENVIRONMENT = import.meta.env.UA_SENTRY_ENVIRONMENT || ""
export const SENTRY_RELEASE = import.meta.env.UA_SENTRY_RELEASE
export const CONVERSATIONAL_BOT_ID = import.meta.env.UA_CONVERSATIONAL_BOT_ID || ""

console.log({
  ACCOUNTS_APP_URL,
  LOOKER_URL,
  MIXPANEL_TOKEN,
  CLOUDFRONT_URL,
  HOST_URL,
  MAINTENANCE_MODE,
  SENTRY_DSN,
  SENTRY_ENVIRONMENT,
  SENTRY_RELEASE,
  CONVERSATIONAL_BOT_ID,
})