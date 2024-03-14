import mixpanel from "mixpanel-browser";

const STAGING_MIXPANE_TOKEN = "6764d1db07e0c65ec6e6cbe52ba4fcb1";

// Initialize Mixpanel with your token
mixpanel.init(STAGING_MIXPANE_TOKEN);

// Actions for interacting with Mixpanel
const Mixpanel = {
  identifyUser: (userId) => {
    mixpanel.identify(userId);
  },
  trackEvent: (eventName, eventProps = {}) => {
    mixpanel.track(eventName, eventProps);
  },
  people: {
    setProperties: (userProps) => {
      if (isProduction) mixpanel.people.set(userProps);
    },
  },
};

export default Mixpanel;
