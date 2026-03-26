import Logo from "../../components/common/Logo";

import { FallbackContainer, ContentContainer } from "./styles";
import { logoutAndInvalidate } from "../../helpers/authHelpers";

const TITLE = "Something went wrong!";
const CONTENT_TEXT =
  "Unified analytics has encountered an error. Please login again later to resolve this issue. If the problem persists, please contact the system administrator.";

const Fallback = () => {
  return (
    <FallbackContainer>
      <ContentContainer>
        <Logo className="ua-logo" name="uaLogo" alt="ua-logo" />
        <h4 className="page-not-found">{TITLE}</h4>
        <p className="error-description">{CONTENT_TEXT}</p>
        <div className="buttons-container">
          <button className="homepage-button" onClick={logoutAndInvalidate}>
            Try again
          </button>
        </div>
      </ContentContainer>
    </FallbackContainer>
  );
};

export default Fallback;
