import styled from "styled-components";

export const CardWithDownArrowContainer = styled.div`
  height: 150px;
  position: relative;
  background: white;
  box-shadow: 0px 5px 15px 0px rgba(0, 0, 0, 0.3);
  padding: 1rem;
  border: 1px solid #e2e8f0;
  border-radius: 0.25rem;
  margin-bottom: 1rem;
  width: ${(props) => props.width};
  left: ${(props) => props.left};
`;

export const TooltipArrow = styled.div`
  width: 50px;
  height: 25px;
  position: absolute;
  top: 100%;
  left: 50%;
  transform: translateX(-50%);
  overflow: hidden;

  &::after {
    content: "";
    position: absolute;
    width: 20px;
    height: 20px;
    background: white;
    transform: translateX(-50%) translateY(-50%) rotate(45deg);
    top: 0;
    left: 50%;
    box-shadow: 1px 1px 20px 0px rgba(0, 0, 0, 0.6);
  }
`;

export const Score = styled.div`
  color: ${(props) => props.color};
  font-size: 40px;
  font-weight: 700;
`;

export const Label = styled.div`
  color: var(--gray-text-04, #3d4759);
  font-size: 14px;
  font-weight: 400;
  line-height: normal;
`;

export const CardContent = styled.div``;
