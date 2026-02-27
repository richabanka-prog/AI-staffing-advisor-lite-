import React, { useEffect, useState } from "react";

import { AuthenticatedRouteContainer } from "./styles";

import Loader from "../Loader";

import {
  logoutFromUAApp,
  setLocalStorageFromCookies,
  fetchAndSaveAccessToken
} from "../../../helpers/authHelpers";
import {
  getItemFromLocalStorage,
  removeItemFromLocalStorage,
} from "../../../helpers/localStorageHelpers";
import {
  LOCAL_STORAGE_KEYS,
} from "../../../constants/AppConstants";
import { getTokenExpirationTime } from "./helpers";

const THIRTY_MINUTES = 30 * 60 * 1000;

const AuthenticatedRoute = ({ children }) => {
  const [isLoggedIn, toggleLoggedIn] = useState(false);

  useEffect(() => {
    setLocalStorageFromCookies();

    if (!getItemFromLocalStorage(LOCAL_STORAGE_KEYS.REFRESH_TOKEN)) {
      console.log("RefreshToken not available");
      logoutFromUAApp();
      return;
    }
    const checkTokenValidityAndRefresh = async () => {
      try {
        removeItemFromLocalStorage(LOCAL_STORAGE_KEYS.ACCESS_TOKEN);
        await fetchAndSaveAccessToken();
        toggleLoggedIn(true);
      } catch (error) {
        console.error("Failed to fetch access token:", error);
        toggleLoggedIn(false);
      }
    };
    if (!getItemFromLocalStorage(LOCAL_STORAGE_KEYS.ACCESS_TOKEN)) {
      checkTokenValidityAndRefresh();
    } else {
      toggleLoggedIn(true);
    }
  }, [])

  if (!isLoggedIn) {
    return (
      <AuthenticatedRouteContainer>
        <Loader size="large" />
      </AuthenticatedRouteContainer>
    );
  }
  return <>{children}</>;
};

export default AuthenticatedRoute;
