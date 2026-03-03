import styled from "styled-components";

export const ProgressBarContainer = styled.div`
  position: relative;
`;
export const BaseBar = styled.div`
  flex: 1;
  height: 0.3rem;
  border-radius: 0.3rem;
  background-color: ${(props) => props.backgroundColor || "#F1F1F1"};
`;
export const Progress = styled.div`
  background-color: ${(props) => props.color};
  height: 0.3rem;
  position: absolute;
  bottom: 0;
  left: 0;
  width: ${(props) => props.width};
  border-radius: 0.3rem;
`;
