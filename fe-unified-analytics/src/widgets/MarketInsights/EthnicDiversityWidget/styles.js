import styled from "styled-components";

export const EthnicDiversityWidgetContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${props => props.isEmpty ? "0" : "1.5rem"};
  padding: 1.5rem;
  background: #ffffff;
  border-radius: 0.5rem;
  flex: 1;
`;
export const Header = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`;
export const ContentContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  flex: 1;
`;

