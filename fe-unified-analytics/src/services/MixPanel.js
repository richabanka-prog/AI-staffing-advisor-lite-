import mixpanel from "mixpanel-browser";
import { getUserAndOtherAttributes } from "../utils/helpers";

const STAGING_MIXPANEL_TOKEN = "6764d1db07e0c65ec6e6cbe52ba4fcb1";

// Initialize Mixpanel with your token
mixpanel.init(STAGING_MIXPANEL_TOKEN, {
  cross_subdomain_cookie: true,
  cross_site_cookie: true,
  secure_cookie: true,
});

// Actions for interacting with Mixpanel
const Mixpanel = {
  identifyUser: (userId) => {
    try {
      mixpanel.identify(userId);
    } catch (e) {
      console.error("Mixpanel idetify error", e);
    }
  },
  trackEvent: (eventName, eventProps = {}) => {
    try {
      mixpanel.track(eventName, {
        ...getUserAndOtherAttributes(),
        ...eventProps,
      });
    } catch (e) {
      console.error("Mixpanel track error", e);
    }
  },
  people: {
    setProperties: (userProps) => {
      try {
        mixpanel.people.set(userProps);
      } catch (e) {
        console.error("Mixpanel people error", e);
      }
    },
  },
};

export default Mixpanel;
