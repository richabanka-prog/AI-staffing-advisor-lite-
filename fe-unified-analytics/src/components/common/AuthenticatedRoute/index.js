import React, { useEffect, useState } from "react";

import { AuthenticatedRouteContainer } from "./styles";

import { Loader } from "..";
import {
  logoutFromUAApp,
  setLocalStorageFromCookies,
} from "../../../helpers/authHelper";

const AuthenticatedRoute = ({ children }) => {
  const [isLoggedIn, toggleLoggedIn] = useState(false);

  useEffect(() => {
    if (window["safari"] !== undefined) {
      console.log("window[safari]", window["safari"]);
      setLocalStorageFromCookies();
    }

    if (
      !localStorage.getItem("refreshToken") &&
      !localStorage.getItem("accessToken")
    ) {
      logoutFromUAApp();
      return;
    }

    if (!localStorage.getItem("refreshToken")) {
      logoutFromUAApp();
      return;
    }
    toggleLoggedIn(true);
  }, []);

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
