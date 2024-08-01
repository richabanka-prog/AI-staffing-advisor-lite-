import styled, { css } from "styled-components";
import { DEVICE_SIZES_PX } from "../../../constants/AppConstants";

export const NewVisitorsByKeywordsWidgetContainer = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 2rem;
  padding: 0.8rem 1rem;
  background: #ffffff;
  flex: 1;
  height: 100%;
`;
export const Header = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;

  ${(props) =>
    !!props.screenWidth &&
    props.screenWidth < DEVICE_SIZES_PX.MOBILE &&
    css`
      display: block;
      margin-bottom: 0.5rem;
    `}
`;
export const ChartContainer = styled.div``;
export const EmptyContainer = styled.div`
  width: 100%;
  height: 100%;
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
`;

export const LegendsContainer = styled.div`
  display: flex;
  gap: 1rem;
`;
export const Legend = styled.div`
  display: flex;
  align-items: center;
  gap: 0.8rem;
`;
export const Marker = styled.div`
  background: ${(props) => props.color || "red"};
  width: 1rem;
  height: 0.5rem;
  border-radius: 0.5rem;
`;
export const Label = styled.div`
  font-size: 0.9rem;
  font-weight: 400;
  white-space: nowrap;
  color: var(--gray-text-03, #718096);
`;
