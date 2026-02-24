import styled from "styled-components";

export const RecruiterCapacityContainer = styled.div`
  width: 100%;
  height: 100%;
  padding-top: 24px;
  padding-bottom: 24px;
  background: white;
  border-radius: 12px;
  outline: 1px #E2E8F0 solid;
  outline-offset: -1px;
  flex-direction: column;
  justify-content: flex-start;
  align-items: flex-start;
  gap: 0px;
  display: flex;
  overflow: hidden;
`;

export const HeaderSection = styled.div`
  align-self: stretch;
  padding-left: 24px;
  padding-right: 24px;
  flex-direction: column;
  justify-content: flex-start;
  align-items: flex-start;
  gap: 8px;
  display: flex;
`;

export const HeaderRow = styled.div`
  align-self: stretch;
  justify-content: space-between;
  align-items: center;
  display: inline-flex;
`;

export const HeaderLeft = styled.div`
  justify-content: flex-start;
  align-items: center;
  gap: 16px;
  display: flex;
`;

export const HeaderTitle = styled.span`
  color: #1A202C;
  font-size: 16px;
  font-weight: 500;
  line-height: 24px;
`;


export const HeaderRight = styled.div`
  flex: 1 1 0;
  justify-content: flex-end;
  align-items: center;
  gap: 13px;
  display: flex;
`;

export const SortByLabel = styled.span`
  color: #3D4759;
  font-size: 14px;
  font-weight: 400;
  line-height: 20px;
`;

export const TableContainer = styled.div`
  align-self: stretch;
  padding-left: 24px;
  padding-right: 24px;
  padding-top: 0px;
  position: relative;
  justify-content: flex-start;
  align-items: flex-start;
  display: flex;
  flex-direction: row;
  overflow-y: auto;
  flex: 1;
  min-height: 0;
  flex-wrap: nowrap;
`;

export const Table = styled.div`
  flex: 1 1 0;
  flex-direction: column;
  justify-content: flex-start;
  align-items: flex-start;
  display: flex;
  min-width: 200px;
  width: 100%;
`;

export const TableHeader = styled.div`
  align-self: stretch;
  min-height: 48px;
  padding: 12px;
  border-bottom: 1px #E2E8F0 solid;
  justify-content: flex-start;
  align-items: center;
  gap: 4px;
  display: inline-flex;
  flex-wrap: wrap;
  align-content: center;
`;

export const TableHeaderText = styled.span`
  color: #718096;
  font-size: 12px;
  font-weight: 400;
  line-height: 18px;
`;

export const TableHeaderWithIcons = styled.div`
  align-self: stretch;
  min-height: 48px;
  padding: 12px;
  border-bottom: 1px #E2E8F0 solid;
  justify-content: flex-start;
  align-items: center;
  gap: 4px;
  display: inline-flex;
  flex-wrap: wrap;
  align-content: center;
`;

export const TableHeaderWithIconsRight = styled.div`
  align-self: stretch;
  min-height: 48px;
  padding: 12px;
  border-bottom: 1px #E2E8F0 solid;
  justify-content: flex-end;
  align-items: center;
  gap: 4px;
  display: inline-flex;
  flex-wrap: wrap;
  align-content: center;
`;

export const HeaderIconContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 4px;
  margin-left: 4px;
  flex-shrink: 0;
`;

export const SortButton = styled.button`
  background: none;
  border: none;
  cursor: pointer;
  padding: 2px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 2px;
  
  &:hover {
    background-color: #E2E8F0;
  }
`;

export const SortIcon = styled.div`
  width: 10px;
  height: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  
  img {
    width: 10px;
    height: 10px;
    opacity: ${props => props.isActive ? 1 : 0.4};
    transform: ${props => props.isAsc ? "rotate(180deg)" : "rotate(0deg)"};
    transition: transform 0.2s ease;
  }
`;

export const TableRow = styled.div`
  align-self: stretch;
  min-height: 48px;
  padding: 12px;
  background: white;
  border-bottom: 1px #E2E8F0 solid;
  justify-content: flex-start;
  align-items: center;
  gap: 4px;
  display: inline-flex;
  flex-wrap: nowrap;
  align-content: center;
`;

export const TableCell = styled.div`
  flex: 1 1 0;
  color: #3D4759;
  font-size: 14px;
  font-weight: 400;
  line-height: 20px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  min-width: 0;
`;

export const TableCellRight = styled.div`
  color: #3D4759;
  font-size: 14px;
  font-weight: 500;
  line-height: 20px;
  text-align: right;
  width: 100%;
`;

export const UtilizationColumn = styled.div`
  flex-shrink: 0;
  max-width: 140px;
  flex-direction: column;
  justify-content: center;
  align-items: flex-start;
  display: inline-flex;
`;

export const UtilizationCell = styled.div`
  align-self: stretch;
  min-height: 48px;
  padding: 12px;
  background: white;
  border-bottom: 1px #E2E8F0 solid;
  justify-content: flex-start;
  align-items: center;
  gap: 8px;
  display: inline-flex;
`;

export const ProgressBarWrapper = styled.div`
  width: 120px;
  height: 6px;
  position: relative;
  background: #E8EAF6;
  overflow: hidden;
  border-radius: 32px;
  flex-shrink: 0;
`;

export const ProgressBarFill = styled.div`
  height: 6px;
  left: 0px;
  top: 0px;
  position: absolute;
  background: ${props => props.color || "#D32F2F"};
  border-radius: 32px;
  width: ${props => {
    const percentage = parseFloat(props.width) || 0;
    // Cap at 100% if utilization is >= 100
    return percentage >= 100 ? "100%" : `${percentage}%`;
  }};
`;

export const UtilizationPercentage = styled.span`
  text-align: right;
  color: #3D4759;
  font-size: 14px;
  font-weight: 500;
  line-height: 18px;
  white-space: nowrap;
  min-width: 45px;
  flex-shrink: 0;
  color: ${props => props.color || "#3D4759"};
`;

export const OrdersColumn = styled.div`
  flex-shrink: 0;
  max-width: 140px;
  flex-direction: column;
  justify-content: flex-start;
  align-items: flex-start;
  display: inline-flex;
`;

export const RecruitersColumn = styled.div`
  flex-shrink: 0;
  max-width: 140px;
  flex-direction: column;
  justify-content: flex-start;
  align-items: flex-start;
  display: inline-flex;
`;

export const BandwidthColumn = styled.div`
  flex-shrink: 0;
  max-width: 140px;
  flex-direction: column;
  justify-content: flex-start;
  align-items: flex-start;
  display: inline-flex;
`;

export const Badge = styled.div`
  padding: 2px 12px;
  background: ${props => {
    if (props.type === "Overloaded") return "#FFEBEE";
    if(props.type === "Stretched" || props.type === "Streched") return "#FFF3E0"
    if (props.type === "Underutilized") return "#EFF3F8";
    if (props.type === "Optimal") return "#E8F5E9";
    return "#E8F5E9";
  }};
  border-radius: 100px;
  justify-content: center;
  align-items: center;
  gap: 2px;
  display: flex;
  width: fit-content;
`;

export const BadgeText = styled.span`
  color: ${props => {
    if (props.type === "Overloaded") return "#E35141";
    if(props.type === "Stretched" || props.type === "Streched") return "#E65100";
    if (props.type === "Underutilized") return "#718096";
    if (props.type === "Optimal") return "#388E3C";
    return "#388E3C";
  }};
  font-size: 12px;
  font-weight: 500;
  line-height: 18px;
`;

