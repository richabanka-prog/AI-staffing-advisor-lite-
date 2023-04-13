import styled from "styled-components";

export const UnauthorizedAccessContainer = styled.div`
  background-color: #f5f5f5;
  height: 100vh;
  width: 100vw;
  text-align: center;
  position: relative;

  .error-text {
    color: #303f9f;
    font-size: 1rem;
    font-weight: 600;
    margin-top: 2.5rem;
  }

  .no-authorization {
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
    max-width: 768px;
    line-height: 2rem;
  }

  .buttons-container {
    margin-top: 3.5rem;

    .refresh-button {
      color: #344054;
      background-color: #ffffff;
      border: 1px solid #d0d5dd;
      box-shadow: 0px 1px 2px rgba(16, 24, 40, 0.05);
      border-radius: 0.5rem;
      padding: 1rem 2rem;
      font-weight: 600;
      font-size: 1.1rem;
      line-height: 1.75rem;
      cursor: pointer;
    }

    .login-button {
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
`;

export const ContentContainer = styled.div`
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
`;
