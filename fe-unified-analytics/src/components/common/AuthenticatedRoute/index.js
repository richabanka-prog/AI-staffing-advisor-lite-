import React, { useEffect, useState } from "react";

import { AuthenticatedRouteContainer } from "./styles";

import Loader from "../Loader";

import {
  logoutFromUAApp,
  setLocalStorageFromCookies,
} from "../../../helpers/authHelper";

const AuthenticatedRoute = ({ children }) => {
  const [isLoggedIn, toggleLoggedIn] = useState(false);

  useEffect(() => {
    setLocalStorageFromCookies();

    if (!localStorage.getItem("refreshToken")) {
      console.log('RefreshToken not available')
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