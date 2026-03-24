import styled from "styled-components";

export const TooltipTrigger = styled.span`
  display: inline-flex;
  cursor: inherit;
`;

export const TooltipArrow = styled.div`
  width: 0;
  height: 0;
  margin: 0 auto;
  border-left: 6px solid transparent;
  border-right: 6px solid transparent;
  border-bottom: 8px solid white;
  filter: drop-shadow(0 -1px 1px rgba(0, 0, 0, 0.09));
`;

export const TooltipPanel = styled.div`
  width: 262px;
  max-width: 100%;
  padding: 12px;
  background: white;
  box-shadow:
    0 0 10px rgba(0, 0, 0, 0.04),
    0 0 20px rgba(0, 0, 0, 0.06),
    0 4px 12px rgba(0, 0, 0, 0.08);
  border-radius: 4px;
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

export const TooltipTitleRow = styled.div`
  display: flex;
  align-items: center;
  gap: 4px;
`;

export const TooltipTitle = styled.span`
  color: #3d4759;
  font-size: 12px;
  font-weight: 500;
  line-height: 18px;
`;

export const TooltipDescription = styled.p`
  margin: 0;
  align-self: stretch;
  color: #718096;
  font-size: 10px;
  font-weight: 400;
  line-height: 14px;
`;
