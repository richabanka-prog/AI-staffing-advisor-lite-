import React from "react";
import { useNavigate } from "react-router-dom";

import { logout } from "../../helpers/authHelper";

import { uaLogo } from "../../assets/icons";
import { UnauthorizedAccessContainer, ContentContainer } from "./styles";
import { removeItemFromLocalStorage } from "../../helpers/commonHelper";
import { LOOKER_ACCESS_TOKEN } from "../../helpers/axiosClient";

const UnauthorizedAccess = () => {
  const navigate = useNavigate();

  const handleRefresh = () => {
    removeItemFromLocalStorage("accessToken");
    removeItemFromLocalStorage(LOOKER_ACCESS_TOKEN);
    navigate("/");
  };

  const handleLogin = () => {
    logout();
  };

  return (
    <UnauthorizedAccessContainer>
      <ContentContainer>
        <img className="ua-logo" src={uaLogo} alt="ua-logo" />
        <p className="error-text">401 error</p>
        <h1 className="no-authorization">No authorization found</h1>
        <p className="error-description">
          We couldn’t validate your credentials. Please login or contact system
          administrator to send you an invite through our product.
        </p>
        <div className="buttons-container">
          <button className="refresh-button" onClick={handleRefresh}>
            Refresh
          </button>
          <button className="login-button" onClick={handleLogin}>
            Login
          </button>
        </div>
      </ContentContainer>
    </UnauthorizedAccessContainer>
  );
};

export default UnauthorizedAccess;
