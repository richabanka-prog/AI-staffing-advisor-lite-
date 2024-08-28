import styled, { css } from "styled-components";
import { DEVICE_SIZES_PX } from "../../../constants/AppConstants";

export const OverviewWidgetContainer = styled.div`
  padding: 0.8rem 0;
  background: #FFFFFF;
  display: flex;
  flex-direction: column;
  gap: 1rem;
  overflow: auto;
  flex: 1;
  height: 100%;

  #vis {
    width: 100% !important;
    margin: 0 !important;
  }
`;
export const Widget = styled.div`
  width: 100%;
  background: #ffffff;
  border-bottom: 1px solid #e2e8f0;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.6rem;
  padding: 1rem;
  flex: 1;

  &:nth-child(odd) {
    background-color: #f7fafc;
  }

  &:last-child {
    border-bottom: none;
  }

  ${(props) =>
    !!props.screenWidth &&
    props.screenWidth < DEVICE_SIZES_PX.MOBILE &&
    css`
      padding: 0.9rem 1rem;
    `}
`;

export const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.6rem 1rem;
`;

export const Label = styled.div`
  font-style: normal;
  font-weight: 600;
  font-size: 1rem;
  line-height: 24px;
  color: #374151;
`;
export const Title = styled.div`
  font-style: normal;
  font-weight: 600;
  font-size: 1rem;
  line-height: 24px;
  color: #374151;
`;

export const ValueH6 = styled.div`
  font-style: normal;
  font-weight: 400;
  font-size: 12px;
  line-height: 14px;
  color: #6b7280;
`;

export const ValueH7Med = styled.div`
  font-weight: 600;
  font-size: 0.9rem;
  white-space: nowrap;
  color: #252f3f;
`;

export const Span = styled.div`
  flex:1;
  display: flex;
  align-items: center;
`;

export const EmptyData = styled.p`
  font-weight: 500;
  font-size: 0.9rem;
  line-height: 2rem;
  width: max-content;
  display: flex;
  align-items: center;
  text-align: right;
  color: #9fa6b2;
`;

export const WidgetRight = styled.div`
  margin-left: 1.2rem;
  width: calc(100% - 20px);
`;

export const CalulatedInfo = styled.div`
  display: flex;
  align-items: center;
  margin-top: 2px;
`;

export const DescriptionIcon = styled.img`
  margin-right: 0.25rem;
`;

export const Description = styled.span`
  color: #6b7280;
  font-weight: 400;
  font-size: 0.75rem;
  line-height: 0.9rem;
`;

export const ContentContainer = styled.div`
  border-top: 1px solid #e2e8f0;
  height: 100%;
  flex: 1;
  overflow-y: scroll;
  display: flex;
  flex-direction: column;
`;

export const EmptyContainer = styled.div`
  width: 100%;
  height: 100%;
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
`;

export const LabelInfo = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`;
