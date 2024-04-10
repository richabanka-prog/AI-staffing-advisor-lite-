import mixpanel from "mixpanel-browser";
import { getUserAndOtherAttributes } from "../utils/helpers";


if (window.__RUNTIME_CONFIG__?.MIXPANEL_TOKEN) {
  // Initialize Mixpanel with your token
  Mixpanel.init(window.__RUNTIME_CONFIG__?.MIXPANEL_TOKEN, {
    cross_subdomain_cookie: true,
    cross_site_cookie: true,
    secure_cookie: true,
    persistence: 'localStorage',
  });
}

// Actions for interacting with Mixpanel
const Mixpanel = {
  identifyUser: (userId) => {
    try {
      if (window.__RUNTIME_CONFIG__?.MIXPANEL_TOKEN) {
        mixpanel.identify(userId);
      }
    } catch (e) {
      console.error("Mixpanel identify error", e);
    }
  },
  trackEvent: (eventName, eventProps = {}) => {
    try {
      if (window.__RUNTIME_CONFIG__?.MIXPANEL_TOKEN) {
        mixpanel.track(eventName, {
          ...getUserAndOtherAttributes(),
          ...eventProps,
        });
      }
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
