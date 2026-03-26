import styled from "styled-components";

export const ColumnStepWidgetContainer = styled.div`
  background: #ffffff;
  padding: ${(props) => (props?.isWidgetCombined ? "0" : "1rem")};
  display: flex;
  flex-direction: column;
  gap: 1rem;
  height: ${(props) => (props?.isWidgetCombined ? "auto" : "100%")};
`;

export const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`;
export const Body = styled.div`
  flex: 1;
`;
export const Footer = styled.div`
  display: flex;
  justify-content: flex-end;
  align-items: center;
`;
