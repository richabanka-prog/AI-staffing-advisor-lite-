import mixpanel from "mixpanel-browser";
import { EMAIL_LS_KEY } from "../constants/AppConstants";
import { getItemFromLocalStorage } from "../helpers/commonHelper";
import { getUserAndOtherAttributes } from "../utils/helpers";
import { MIXPANEL_TOKEN } from "../constants/Environment";

mixpanel.init(MIXPANEL_TOKEN, {
  cross_subdomain_cookie: true,
  cross_site_cookie: true,
  secure_cookie: true,
  persistence: "localStorage",
});

// Actions for interacting with Mixpanel
const Mixpanel = {
  identifyUser: (userId) => {
    try {
      if (MIXPANEL_TOKEN) {
        mixpanel.init(MIXPANEL_TOKEN, {
          cross_subdomain_cookie: true,
          cross_site_cookie: true,
          secure_cookie: true,
          persistence: "localStorage",
        });
        setTimeout(() => {
          mixpanel.identify(userId);
        }, 500);
      }
    } catch (e) {
      console.error("Mixpanel identify error", e);
    }
  },
  trackEvent: (eventName, eventProps = {}) => {
    try {
      if (MIXPANEL_TOKEN) {
        mixpanel.track(eventName, {
          ...getUserAndOtherAttributes(),
          ...eventProps,
        });
      }
    } catch (e) {
      console.error("Mixpanel track error", e);
      if (MIXPANEL_TOKEN) {
        mixpanel.init(MIXPANEL_TOKEN, {
          cross_subdomain_cookie: true,
          cross_site_cookie: true,
          secure_cookie: true,
          persistence: "localStorage",
        });
        const userId = getItemFromLocalStorage(EMAIL_LS_KEY);
        setTimeout(() => {
          mixpanel.identify(userId);
        }, 500);
      }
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
