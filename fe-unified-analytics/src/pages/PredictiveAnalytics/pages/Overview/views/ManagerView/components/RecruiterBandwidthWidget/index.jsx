import React, { useMemo } from "react";
import styled from "styled-components";

const WidgetContainer = styled.div`
  background: white;
  border-radius: 12px;
  padding: 24px;
  display: flex;
  flex-direction: column;
  height: 100%;
  max-height: 100%;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  overflow: hidden;
`;

const Header = styled.div`
  margin-bottom: 1rem;
`;

const Title = styled.div`
  font-size: 16px;
  font-weight: 600;
  color: #3d4759;
`;

const Subtitle = styled.div`
  font-size: 14px;
  color: #64748b;
`;

const TableContainer = styled.div`
  overflow-x: auto;
  overflow-y: auto;
  flex: 1;
  max-height: 100%;
  min-height: 0;
`;

const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
`;

const Thead = styled.thead`
  border-bottom: 1px solid #e5e7eb;
`;

const Th = styled.th`
  text-align: left;
  padding: 0.75rem 0.5rem;
  font-size: 12px;
  font-weight: 600;
  color: #64748b;
  text-transform: uppercase;
  letter-spacing: 0.5px;
`;

const Tbody = styled.tbody``;

const Tr = styled.tr`
  border-bottom: 1px solid #f3f4f6;

  &:last-child {
    border-bottom: none;
  }

  &:hover {
    background-color: #fafafa;
  }
`;

const Td = styled.td`
  padding: 1rem 0.5rem;
  font-size: 14px;
  color: #3d4759;
`;

const RecruiterName = styled.div`
  font-weight: 500;
  color: #3d4759;
`;

const ProgressBarContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

const ProgressBar = styled.div`
  flex: 1;
  height: 8px;
  background-color: #f3f4f6;
  border-radius: 4px;
  overflow: hidden;
  position: relative;
`;

const ProgressFill = styled.div`
  height: 100%;
  background-color: ${(props) => {
    const percentage = props.percentage;
    if (percentage >= 50) return "#DC2626";
    if (percentage >= 30) return "#F59E0B";
    return "#22C55E";
  }};
  border-radius: 4px;
  transition: width 0.3s ease;
  width: ${(props) => props.percentage}%;
`;

const ProgressText = styled.span`
  font-size: 12px;
  color: #64748b;
  white-space: nowrap;
  min-width: 50px;
`;

const BandwidthBadge = styled.span`
  padding: 0.25rem 0.625rem;
  border-radius: 12px;
  font-size: 12px;
  font-weight: 600;
  text-transform: capitalize;
  background-color: ${(props) => {
    switch (props.status) {
      case "overloaded":
        return "#FEF2F2";
      case "stretched":
        return "#FEF9E7";
      case "optimal":
        return "#F0FDF4";
      case "underutilized":
        return "#EFF6FF";
      default:
        return "#F3F4F6";
    }
  }};
  color: ${(props) => {
    switch (props.status) {
      case "overloaded":
        return "#991B1B";
      case "stretched":
        return "#92400E";
      case "optimal":
        return "#166534";
      case "underutilized":
        return "#1E40AF";
      default:
        return "#4B5563";
    }
  }};
`;

const EmptyState = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  flex: 1;
  color: #64748b;
  font-size: 14px;
`;

const RecruiterBandwidthWidget = ({ data }) => {
  // Parse the JSON string from API response
  const recruiters = useMemo(() => {
    try {
      if (!data || !data.length) return [];
      const rawData = data[0]?.["Recruiter Performance Summary"];
      if (!rawData) return [];
      return JSON.parse(rawData);
    } catch (error) {
      console.error("Error parsing recruiter data:", error);
      return [];
    }
  }, [data]);

  const formatNameFromEmail = (email) => {
    const namePart = email.split("@")[0].replace(/\./g, " ");
    return namePart
      .split(" ")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");
  };

  if (!recruiters.length) {
    return (
      <WidgetContainer>
        <Header>
          <Title>Recruiter bandwidth & performance</Title>
          <Subtitle>Individual performance, capacity, and fulfillment tracking</Subtitle>
        </Header>
        <EmptyState>No data available</EmptyState>
      </WidgetContainer>
    );
  }

  return (
    <WidgetContainer>
      <Header>
        <Title>Recruiter bandwidth & performance</Title>
        <Subtitle>Individual performance, capacity, and fulfillment tracking</Subtitle>
      </Header>

      <TableContainer>
        <Table>
          <Thead>
            <Tr>
              <Th>Recruiter</Th>
              <Th>Risky orders/Total active orders</Th>
              <Th>Avg fill probability</Th>
              <Th>Avg time to fill</Th>
              <Th>Total hires</Th>
              <Th>Bandwidth</Th>
            </Tr>
          </Thead>
          <Tbody>
            {recruiters.map((recruiter, index) => {
              const riskPercentage =
                recruiter.active_orders > 0
                  ? (recruiter.high_risk_orders / recruiter.active_orders) * 100
                  : 0;

              return (
                <Tr key={index}>
                  <Td>
                    <RecruiterName>{formatNameFromEmail(recruiter.recruiter_email)}</RecruiterName>
                  </Td>
                  <Td>
                    <ProgressBarContainer>
                      <ProgressBar>
                        <ProgressFill percentage={riskPercentage} />
                      </ProgressBar>
                      <ProgressText>
                        {recruiter.high_risk_orders}/{recruiter.active_orders}
                      </ProgressText>
                    </ProgressBarContainer>
                  </Td>
                  <Td>{parseFloat((recruiter.avg_fill_prob * 100)?.toFixed(1))}%</Td>
                  <Td>{Math.round(recruiter.avg_ttf)} days</Td>
                  <Td>{recruiter.total_hires}</Td>
                  <Td>
                    <BandwidthBadge status={recruiter.bandwidth_status}>
                      {recruiter.bandwidth_status}
                    </BandwidthBadge>
                  </Td>
                </Tr>
              );
            })}
          </Tbody>
        </Table>
      </TableContainer>
    </WidgetContainer>
  );
};

export default RecruiterBandwidthWidget;
