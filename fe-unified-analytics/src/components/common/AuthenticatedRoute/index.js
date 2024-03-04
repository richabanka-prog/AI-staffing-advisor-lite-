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
    console.log('Start of useEffect')
    setLocalStorageFromCookies();

    console.log('refreshToken', localStorage.getItem("refreshToken"))
    if (!localStorage.getItem("refreshToken")) {
      console.log('refreshToken not available')
      // logoutFromUAApp();
      return;
    }
    // toggleLoggedIn(true);
    console.log('End of useEffect')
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