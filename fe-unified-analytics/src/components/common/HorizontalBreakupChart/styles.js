import styled, { css } from "styled-components";

export const HorizontalBreakupChartContainer = styled.div`
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`;
export const LabelContainer = styled.div`
  display: flex;
  flex-direction: column;
  position: absolute;
  top: 0;
  border-left: ${(props) =>
    !props.lastItem ? `2px solid ${props.color}` : "none"};
  border-right: ${(props) =>
    props.lastItem ? `2px solid ${props.color}` : "none"};
  left: ${(props) => props.left};
  width: ${(props) => props.width};
  padding: 1rem;

  ${(props) =>
    !!props.lastItem &&
    css`
      overflow: visible;
      direction: rtl;
    `}
`;
export const ProgressBarContainer = styled.div`
  position: relative;
`;
export const BaseBar = styled.div`
  flex: 1;
  height: 0.7rem;
  border-radius: 0.3rem;
`;
export const Progress = styled.div`
  background-color: ${(props) => props.color};
  height: 0.7rem;
  position: absolute;
  bottom: 0;
  left: ${(props) => props.left};
  width: ${(props) => props.width};
  margin-left: ${(props) => `${props.marginLeft}px`};

  ${(props) =>
    !!props.firstItem &&
    css`
      border-top-left-radius: 0.3rem;
      border-bottom-left-radius: 0.3rem;
      margin-left: 0;
    `}

  ${(props) =>
    !!props.lastItem &&
    css`
      border-top-right-radius: 0.3rem;
      border-bottom-right-radius: 0.3rem;
    `}
`;
export const ValueText = styled.h2`
  color: #3d4759;
  font-weight: 700;
  font-size: 2rem;
  text-align: ${(props) => (props.lastItem ? "right" : "left")};
`;
export const Label = styled.p`
  color: #3d4759;
  font-weight: 400;
  font-size: 0.9rem;
  text-align: ${(props) => (props.lastItem ? "right" : "left")};
  white-space: nowrap;

  ${(props) =>
    !!props.lastItem &&
    css`
      width: max-content;
    `}
`;
export const ScaleContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
`;
export const ScaleText = styled.p`
  color: #777777;
  font-weight: 400;
  font-size: 0.8rem;
`;

export const CardContainer = styled.div`
  position: absolute;
  bottom: 40px;
  left: ${props => props.value <= 5 ? `calc(-20px + ${props.value * 3}px)` : props.value <= 15 ? "0" : props.value >= 95 ? "calc(100% - 4rem)" : props.value >= 85 ? "calc(100% - 5rem)" : `calc(${props.left}% - 2.5rem)`}
`;
