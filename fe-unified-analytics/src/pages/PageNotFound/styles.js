import styled from "styled-components";
import { devices } from "../../constants/AppConstants";

export const PageNotFoundContainer = styled.div`
  height: 100vh;
  text-align: center;
  display: flex;
  align-items: center;
  justify-content: center;

  .error-text {
    color: #303f9f;
    font-size: 1rem;
    font-weight: 600;
    margin-top: 2.5rem;
  }

  .page-not-found {
    color: #101828;
    font-size: 4rem;
    font-weight: 600;
    line-height: 4.5rem;
  }

  .error-description {
    margin-top: 0.75rem;
    color: #475467;
    font-size: 1.3rem;
    font-weight: 400;
    max-width: 736px;
    line-height: 2rem;
  }

  .buttons-container {
    margin-top: 3.5rem;

    .homepage-button {
      color: #ffffff;
      background-color: #303f9f;
      border: 1px solid #283593;
      box-shadow: 0px 1px 2px rgba(16, 24, 40, 0.05);
      border-radius: 0.5rem;
      padding: 1rem 2rem;
      font-weight: 600;
      font-size: 1.1rem;
      line-height: 1.75rem;
      margin-left: 0.75rem;
      cursor: pointer;
    }
  }

  @media screen and ${devices.mobile} {
    .page-not-found {
      font-size: 1.5rem;
      line-height: 2.5rem;
      margin-top: 1rem;
      margin-bottom: 1rem;
    }

    .error-description {
      margin-top: 0;
      font-size: 1.1rem;
      max-width: auto;
    }

    .buttons-container {
      margin-top: 1rem;
    }

    .error-text {
      margin-top: 1rem;
    }
  }
`;

export const ContentContainer = styled.div`
  padding: 4rem;
`;
