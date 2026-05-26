import styled from "styled-components";

export const RedeploymentRadarContainer = styled.div`
  width: 100%;
  height: 700px;
  padding-left: 24px;
  padding-right: 24px;
  padding-top: 16px;
  padding-bottom: 16px;
  background: white;
  /* Remove overflow: hidden; to allow tooltips to show */
  border-radius: 12px;
  outline: 1px #e2e8f0 solid;
  outline-offset: -1px;
  display: flex;
  flex-direction: column;
  gap: 20px;
  position: relative; /* Add this for tooltip positioning */
`;

export const HeaderSection = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

export const HeaderTopRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
`;

export const WorkforcePlannerLink = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  color: #303f9f;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  text-decoration: none;
  white-space: nowrap;

  &:hover {
    text-decoration: underline;
  }

  svg {
    flex-shrink: 0;
  }
`;

export const Title = styled.span`
  color: #1a202c;
  font-size: 16px;
  font-weight: 500;
  line-height: 24px;
`;

export const Subtitle = styled.span`
  color: #718096;
  font-size: 12px;
  font-weight: 400;
  line-height: 20px;
`;

export const TabsContainer = styled.div`
  align-self: stretch;
  border-bottom: 1px #e2e8f0 solid;
  display: flex;
  gap: 32px;
`;

export const Tab = styled.button`
  padding-top: 16px;
  padding-bottom: 16px;
  background: none;
  border: none;
  cursor: pointer;
  color: ${(props) => (props.active ? "#303F9F" : "#3D4759")};
  font-size: 14px;
  font-weight: ${(props) => (props.active ? "600" : "400")};
  line-height: 20px;
  border-bottom: ${(props) => (props.active ? "2px solid #303F9F" : "none")};
  display: flex;
  justify-content: center;
  align-items: center;
  gap: ${(props) => (props.active ? "10px" : "4px")};
`;

export const ContentArea = styled.div`
  flex: 1;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

// Redeployment Tab Styles
export const RedeploymentList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

export const RedeploymentCard = styled.div`
  background: white;
  border-radius: 8px;
  outline: 1px #e2e8f0 solid;
  outline-offset: -1px;
  display: flex;
  flex-direction: column;
`;

export const CardHeader = styled.div`
  padding: 16px;
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

export const EmployeeName = styled.span`
  color: #1a202c;
  font-size: 16px;
  font-weight: 500;
  line-height: 24px;
`;

export const CardHeaderRight = styled.div`
  display: flex;
  gap: 24px;
  align-items: center;
`;

export const EndDateContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 4px;
`;

export const EndDateLabel = styled.span`
  color: #718096;
  font-size: 14px;
  font-weight: 400;
  line-height: 20px;
`;

export const EndDateValue = styled.span`
  color: #3d4759;
  font-size: 14px;
  font-weight: 500;
  line-height: 20px;
`;

export const DaysLeft = styled.span`
  color: ${(props) => (props.urgent ? "#D32F2F" : "#1A202C")};
  font-size: 14px;
  font-weight: 500;
  line-height: 20px;
`;

export const CardDetails = styled.div`
  padding-top: 12px;
  padding-bottom: 16px;
  padding-left: 16px;
  padding-right: 16px;
  background: #f7fafc;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
`;

export const SectionContainer = styled.div`
  flex: 1;
  min-width: 0; /* Allow flex item to shrink below content size */
  max-width: 300px;
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

export const RoleInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

export const RoleLabel = styled.span`
  color: #718096;
  font-size: 12px;
  font-weight: 400;
  line-height: 18px;
`;

export const RoleTitle = styled.span`
  color: #1a202c;
  font-size: 14px;
  font-weight: 500;
  line-height: 20px;
  /* Allow text to wrap */
  word-wrap: break-word;
  overflow-wrap: break-word;
  /* Remove: white-space: nowrap; */
`;

export const RoleMeta = styled.div`
  display: flex;
  align-items: center;
  gap: 4px;
`;

export const RoleMetaText = styled.span`
  color: #718096;
  font-size: 14px;
  font-weight: 400;
  line-height: 20px;
  max-width: 150px;
  /* Truncate the job category to a single line; the surrounding Tooltip shows
     the full value on hover. */
  display: inline-block;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  vertical-align: bottom;
`;

export const Separator = styled.div`
  width: 1px;
  height: 14px;
  background: #718096;
  border-radius: 4px;
`;

export const RecruiterInfo = styled.span`
  color: #3d4759;
  font-size: 14px;
  font-weight: 500;
  line-height: 20px;
  max-width: 150px;
  word-wrap: break-word;
  overflow-wrap: break-word;
  /* Remove: white-space: nowrap; overflow: hidden; text-overflow: ellipsis; */
`;

export const RecruiterLabel = styled.span`
  color: #718096;
  font-size: 14px;
  font-weight: 400;
  line-height: 20px;
  display: flex;
  align-items: center;
  gap: 4px;
  min-width: fit-content;
`;

export const ArrowIconContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
`;

// Assignment End Tracker Tab Styles
export const AssignmentEndHeader = styled.div`
  padding-top: 0;
  padding-bottom: 8px;
  padding-left: 16px;
  padding-right: 16px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-bottom: 1px #e2e8f0 solid;
  margin-bottom: 8px;
`;

export const HeaderColumn = styled.div`
  display: flex;
  justify-content: ${(props) => (props.align === "end" ? "flex-end" : "flex-start")};
  align-items: center;
  gap: 4px;
`;

export const HeaderColumnLabel = styled.span`
  color: #718096;
  font-size: 14px;
  font-weight: 400;
  line-height: 20px;
`;

export const AssignmentEndList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

export const AssignmentEndCard = styled.div`
  background: white;
  border-radius: 8px;
  outline: 1px #e2e8f0 solid;
  outline-offset: -1px;
  display: flex;
  flex-direction: column;
`;

export const AssignmentEndRow = styled.div`
  padding: 16px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  overflow-x: scroll;
`;

export const RightColumnsContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 24px;
`;

export const NameColumn = styled.div`
  width: 120px;
  display: flex;
  justify-content: flex-start;
  align-items: center;
  gap: 10px;
`;

export const CategoryColumn = styled.div`
  width: 120px;
  display: flex;
  justify-content: flex-start;
  align-items: center;
  gap: 10px;
`;

export const DateColumn = styled.div`
  width: 110px;
  display: flex;
  justify-content: flex-start;
  align-items: center;
  gap: 10px;
`;

export const DaysLeftColumn = styled.div`
  width: 100px;
  display: flex;
  justify-content: flex-end;
  align-items: center;
  gap: 10px;
`;

export const ColumnValue = styled.span`
  color: ${(props) => (props.urgent ? "#D32F2F" : props.color || "#3D4759")};
  font-size: ${(props) => props.fontSize || "14px"};
  font-weight: ${(props) => props.fontWeight || "500"};
  line-height: 20px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`;

export const AssignmentEndDetails = styled.div`
  padding-top: 12px;
  padding-bottom: 16px;
  padding-left: 16px;
  padding-right: 16px;
  border-top: 1px dashed #e2e8f0;
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

export const CurrentRoleTitle = styled.span`
  color: #3d4759;
  font-size: 14px;
  font-weight: 500;
  line-height: 20px;

  span {
    color: #718096;
    font-weight: 400;
  }
`;

export const CurrentRoleClient = styled.span`
  color: #718096;
  font-size: 14px;
  font-weight: 400;
  line-height: 20px;
`;

export const RecruiterContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 4px;
`;

export const EmptyStateContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100%;
  flex: 1;
`;
export const ColumnValueCategory = styled.span`
  color: ${(props) => (props.urgent ? "#D32F2F" : props.color || "#3D4759")};
  font-size: ${(props) => props.fontSize || "14px"};
  font-weight: ${(props) => props.fontWeight || "500"};
  line-height: 20px;
  max-width: 120px;
  /* Truncate the job category to a single line; the surrounding Tooltip shows
     the full value on hover. */
  display: inline-block;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  vertical-align: bottom;
`;
