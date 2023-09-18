import React from "react";

import { logout } from "../../helpers/authHelper";

// import { uaLogo } from "../../assets/icons";
import { UnauthorizedAccessContainer, ContentContainer } from "./styles";

const UnauthorizedAccess = () => {
  const handleLogin = () => {
    logout();
  };

  return (
    <UnauthorizedAccessContainer>
      <ContentContainer>
        {/* <img className="ua-logo" src={uaLogo} alt="ua-logo" /> */}
        <Logo className="ua-logo" name="uaLogo" />
        <p className="error-text">401 error</p>
        <h1 className="no-authorization">No authorization found</h1>
        <p className="error-description">
          We couldn’t validate your credentials. Please login or contact system
          administrator to send you an invite through our product.
        </p>
        <div className="buttons-container">
          <button className="login-button" onClick={handleLogin}>
            Login
          </button>
        </div>
      </ContentContainer>
    </UnauthorizedAccessContainer>
  );
};

export default UnauthorizedAccess;
