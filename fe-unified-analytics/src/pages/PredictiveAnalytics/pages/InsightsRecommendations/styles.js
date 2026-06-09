import styled, { css } from "styled-components";
import { Base } from "../../../../components/common/Switch/styles";

export const Container = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
  flex: 1;
  height: calc(100% - 5rem);
  min-height: 0;
  overflow-y: auto;
  /* Match the Analytics tab's bottom buffer so the last cards aren't clipped
     on the default (unscrolled) view. */
  padding-bottom: 108px;
`;
export const TopHeader = styled.div``;

export const Header = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  width: 100%;
`;

export const FiltersContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  border-bottom: 1px solid #e2e8f0;
`;

export const RightContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 1rem;
  padding-right: 1rem;
  flex: 1;

  ${Base} {
    background-color: #c5cae9;
  }
`;

export const TabsRow = styled.div`
  display: flex;
  gap: 0.5rem;
  flex-wrap: wrap;
  height: 100%;
`;

export const Tab = styled.button`
  background: none;
  font-size: 14px;
  font-weight: 500;
  color: #3d4759;
  padding: 8px 12px;
  // border-radius: 100px;
  // border: 1px solid #E2E8F0;
  cursor: pointer;
  transition:
    background 0.2s,
    color 0.2s;
  white-space: nowrap;
  border: none;
  ${({ selected }) =>
    selected &&
    css`
      // background:#C5CAE9;
      color: #303f9f;
      font-weight: 600;
      border-bottom: 2px solid #303f9f;
    `}
  .tab-count {
    color: #b0b0b0;
    font-size: 13px;
    margin-left: 2px;
  }
`;

export const EmptyContainer = styled.div`
  min-height: 70vh;
  flex: 1;
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
`;

export const RecruiterEmptyContent = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  padding: 24px;
  min-height: 0;
`;

export const Body = styled.div`
  background: #ffffff;
  display: flex;
  flex-direction: column;
  gap: 1rem;
  flex: 1;
  border: 1px solid #e2e8f0;
  border-radius: 1rem;
  padding: 1rem;
`;

export const CardList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  flex: 1;
`;

export const Card = styled.div`
  display: flex;
  flex-direction: ${({ isTangible }) => (isTangible ? "column" : "row")};
  align-items: flex-start;
  background: #fff;
  border-radius: 12px;
  border: 1px solid #f1f1f1;
  gap: 1rem;
  box-shadow: 0 1px 2px rgba(16, 30, 54, 0.04);
  position: relative;
  cursor: pointer;
`;
export const CardWrapper = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 1rem;
  flex: 1;
  padding: 1rem;
  width: 100%;
`;
export const CardIcon = styled.div`
  width: 36px;
  height: 36px;
  border-radius: 0.8rem;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 20px;
  background: ${({ bgColor }) => bgColor};
`;

export const CardContent = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

export const CardTitle = styled.div`
  font-size: 16px;
  font-weight: 600;
  color: #3d4759;
`;

export const CardDescription = styled.div`
  font-size: 14px;
  color: #3d4759;
  font-weight: 400;
`;

export const CardTag = styled.div`
  display: inline-block;
  padding: 2px 10px;
  border-radius: 8px;
  font-size: 12px;
  font-weight: 500;
  align-self: flex-start;
  background: ${({ bgColor }) => bgColor};
  color: ${({ color }) => color};
  white-space: nowrap;
`;

export const InfoContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
`;

export const TangibleHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  background: #e4e8ff;
  padding: 0.5rem;
  border-radius: 12px;
  border-bottom-left-radius: 0;
  border-bottom-right-radius: 0;
  flex: 1;
  width: 100%;
`;

export const TangibleTitle = styled.span`
  font-size: 14px;
  font-weight: 500;
  color: #3d4759;
`;

export const ImmediateTag = styled.div`
  display: flex;
  gap: 0.5rem;
  padding: 2px 10px;
  border-radius: 12px;
  border: 1px solid #c5cae9;
  font-size: 12px;
  font-weight: 500;
  background: #e8eaf663;
  color: #303f9f;
  white-space: nowrap;
`;

export const FocusAreasContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 12px 0;
`;

export const FocusAreasLeft = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  flex: 1;
  min-width: 0;
  overflow: hidden;
`;

export const FocusAreasLabel = styled.span`
  font-size: 14px;
  font-weight: 500;
  color: #3d4759;
  white-space: nowrap;
`;

export const FocusAreasChipsWrapper = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  flex: 1;
  overflow: hidden;
`;

export const FocusAreasChipsContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  overflow-x: auto;
  overflow-y: hidden;
  flex: 1;
  min-width: 0;
  scroll-behavior: smooth;

  /* Hide scrollbar */
  -ms-overflow-style: none;
  scrollbar-width: none;
  &::-webkit-scrollbar {
    display: none;
  }
`;

export const ScrollButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
  border-radius: 50%;
  border: 1px solid #303f9f;
  background: #ffffff;
  cursor: pointer;
  flex-shrink: 0;
  transition: all 0.2s;

  &:hover {
    background: #e8eaf6;
  }

  svg {
    color: #303f9f;
  }
`;

export const FocusAreaChip = styled.button`
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 4px 12px;
  border-radius: 100px;
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s;
  white-space: nowrap;
  flex-shrink: 0;
  border: 1px solid ${({ selected }) => (selected ? "#303F9F" : "#E2E8F0")};
  background: ${({ selected }) => (selected ? "#E8EAF6" : "#FFFFFF")};
  color: ${({ selected }) => (selected ? "#303F9F" : "#3D4759")};

  &:hover {
    background: ${({ selected }) => (selected ? "#C5CAE9" : "#F7F8FA")};
  }
`;

export const SwitchesContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
  flex-shrink: 0;
`;

// Manager View Styles
export const Avatar = styled.div`
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: #e8eaf6;
  color: #303f9f;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  font-weight: 600;
  flex-shrink: 0;
`;

export const EntityName = styled.span`
  font-size: 16px;
  font-weight: 600;
  color: #3d4759;
`;

export const BandwidthChip = styled.div`
  padding: 4px 8px;
  border-radius: 8px;
  background: ${({ type }) => {
    switch (type) {
      case "Overloaded":
        return "#FFEBEE";
      case "Underutilized":
        return "#EFF3F8";
      case "Optimal":
        return "#D1FAE5";
      case "Stretched":
        return "#FFF3E0";
      default:
        return "#E2E8F0";
    }
  }};
  color: ${({ type }) => {
    switch (type) {
      case "Overloaded":
        return "#D32F2F";
      case "Underutilized":
        return "#718096";
      case "Optimal":
        return "#388E3C";
      case "Stretched":
      case "Streched": // API typo: support both spellings
        return "#F57C00";
      default:
        return "#388E3C";
    }
  }};
`;

export const OrdersAffected = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 4px;
  min-width: 120px;
`;

export const OrdersText = styled.span`
  font-size: 12px;
  font-weight: 500;
  color: #3d4759;
`;

export const ProgressBar = styled.div`
  width: 80px;
  height: 4px;
  background: #e2e8f0;
  border-radius: 2px;
  overflow: hidden;
`;

export const ProgressFill = styled.div`
  height: 100%;
  background: #dc2626;
  border-radius: 2px;
  width: ${({ percentage }) => percentage}%;
`;

export const CardSubtitle = styled.div`
  font-size: 14px;
  font-weight: 400;
  color: #718096;
`;

export const TagWithIcon = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
  padding: 4px 8px;
  border-radius: 8px;
  font-size: 12px;
  font-weight: 500;
  background: #e2e8f0;
  color: #3d4759;
  white-space: nowrap;
`;

export const FocusAreasList = styled.div`
  display: flex;
  align-items: center;
  gap: 4px;
  flex-wrap: wrap;
`;

export const FocusAreaItem = styled.span`
  font-size: 12px;
  color: #3d4759;
  display: flex;
  align-items: center;
  gap: 4px;

  &::before {
    content: "•";
    color: #718096;
    font-size: 30px;
    line-height: 1;
  }

  &:first-child::before {
    content: "";
  }
`;

export const CardRow = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ gap }) => gap || "12px"};
  flex-wrap: ${({ wrap }) => wrap || "nowrap"};
`;

export const PaginationContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 16px;
  padding: 12px 16px;
  border-top: 1px solid #e2e8f0;
`;

export const PaginationInfo = styled.span`
  font-size: 14px;
  color: #718096;
`;

export const PaginationControls = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
`;

export const PaginationButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  border: 1px solid #e2e8f0;
  border-radius: 4px;
  background: #ffffff;
  cursor: pointer;
  transition: all 0.2s;

  &:hover:not(:disabled) {
    background: #f7f8fa;
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

export const ItemsPerPage = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 14px;
  color: #718096;
`;
