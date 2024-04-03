import mixpanel from "mixpanel-browser";

const STAGING_MIXPANEL_TOKEN = "6764d1db07e0c65ec6e6cbe52ba4fcb1";

// Initialize Mixpanel with your token
// mixpanel.init(STAGING_MIXPANEL_TOKEN, { cross_subdomain_cookie: true, cross_site_cookie: true, secure_cookie: true });

// Actions for interacting with Mixpanel
const Mixpanel = {
  identifyUser: (userId) => {
    // mixpanel.identify(userId);
  },
  trackEvent: (eventName, eventProps = {}) => {
    // mixpanel.track(eventName, eventProps);
  },
  people: {
    setProperties: (userProps) => {
      // mixpanel.people.set(userProps);
    },
  },
};

export default Mixpanel;
