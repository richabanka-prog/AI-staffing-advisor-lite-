import styled from "styled-components";

export const CardWithDownArrowContainer = styled.div`
  min-height: 110px;
  width: 100px;
  position: relative;
  background: white;
  box-shadow: 0px 2px 12px 0px rgba(0, 0, 0, 0.2);
  padding: 1rem 0.8rem;
  border: 1px solid #e2e8f0;
  border-radius: 0.25rem;
  margin-bottom: 0.75rem;
`;

export const TooltipArrow = styled.div`
  width: 25px;
  height: 25px;
  position: absolute;
  top: 100%;
  left: ${(props) => props.left};
  transform: ${(props) => (props.value <= 15 || props.value >= 85 ? "none" : "translateX(-50%)")};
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
    box-shadow: 1px 1px 8px 0px rgba(0, 0, 0, 0.2);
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

export const CardContent = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
`;
