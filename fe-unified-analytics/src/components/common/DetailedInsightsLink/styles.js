import styled from "styled-components";

export const DetailedInsightsLinkContainer = styled.div`
  position: relative;
`;

export const TextContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 0.2rem;
  opacity: ${(props) => (props.disabled ? "0.3" : "1")};
  cursor: ${(props) => (props.disabled ? "not-allowed" : "pointer")};
  color: #283593;
  font-size: 0.9rem;
  font-weight: 500;
`;

export const InfoContainer = styled.div`
  display: none;
  border: 1px solid #e2e8f0;
  border-radius: 0.5rem;
  color: #252f3f;
  font-weight: 400;
  font-size: 0.8rem;
  line-height: 1.5rem;
  position: absolute;
  bottom: 1.5rem;
  right: 1rem;
  width: 12rem;
  padding: 1rem 1.2rem;
  z-index: 5;
  opacity: 1;
  background-color: #ffffff;

  ${DetailedInsightsLinkContainer}:hover & {
    display: block;
  }
`;
export const Arrow = styled.div`
  display: none;
  position: absolute;
  bottom: 1rem;
  right: 2rem;
  width: 0;
  height: 0;
  border-left: 10px solid transparent;
  border-right: 10px solid transparent;
  border-top: 10px solid #e2e8f0;

  ${DetailedInsightsLinkContainer}:hover & {
    display: block;
  }
`;
