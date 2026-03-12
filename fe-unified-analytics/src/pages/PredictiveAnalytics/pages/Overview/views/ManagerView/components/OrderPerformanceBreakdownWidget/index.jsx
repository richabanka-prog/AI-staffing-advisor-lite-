import React, { useState, useMemo } from "react";
import styled from "styled-components";
import Icon from "../../../../../../../../components/common/Icon";

const WidgetContainer = styled.div`
  background: white;
  border-radius: 12px;
  padding: 24px;
  display: flex;
  flex-direction: column;
  height: 600px;
  max-height: 100%;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  overflow: hidden;
`;

const Header = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
`;

const Title = styled.div`
  font-size: 16px;
  font-weight: 600;
  color: #3D4759;
`;

const DropdownContainer = styled.div`
  position: relative;
`;

const DropdownButton = styled.button`
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 0.5rem 0.75rem;
  background: white;
  border: 1px solid #E5E7EB;
  border-radius: 6px;
  cursor: pointer;
  font-size: 14px;
  color: #3D4759;
  font-family: inherit;
  transition: all 0.2s ease;

  &:hover {
    border-color: #CBD5E1;
    background: #F9FAFB;
  }
`;

const DropdownMenu = styled.div`
  position: absolute;
  top: calc(100% + 4px);
  right: 0;
  background: white;
  border: 1px solid #E5E7EB;
  border-radius: 6px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  min-width: 180px;
  z-index: 100;
  overflow: hidden;
`;

const DropdownOption = styled.div`
  padding: 12px 16px;
  font-size: 13px;
  color: #3D4759;
  cursor: pointer;
  transition: background 0.15s ease;

  &:hover {
    background: #F3F4F6;
  }

  &.active {
    background: #EEF2FF;
    color: #4338CA;
    font-weight: 500;
  }
`;

const TableContainer = styled.div`
  overflow-x: auto;
  overflow-y: auto;
  flex: 1;
  min-height: 0;
`;

const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
`;

const Thead = styled.thead`
  position: sticky;
  top: 0;
  background: white;
  z-index: 1;
  border-bottom: 1px solid #E5E7EB;
`;

const Th = styled.th`
  text-align: left;
  padding: 0.75rem 0.5rem;
  font-size: 12px;
  font-weight: 600;
  color: #64748B;
  text-transform: uppercase;
  letter-spacing: 0.5px;
`;

const Tbody = styled.tbody``;

const Tr = styled.tr`
  border-bottom: 1px solid #F3F4F6;
  
  &:last-child {
    border-bottom: none;
  }
  
  &:hover {
    background-color: #FAFAFA;
  }
`;

const Td = styled.td`
  padding: 0.875rem 0.5rem;
  font-size: 14px;
  color: #3D4759;
`;

const CategoryName = styled.div`
  font-weight: 400;
  color: #1E293B;
`;

const RiskBadge = styled.span`
  display: inline-block;
  padding: 4px 12px;
  border-radius: 12px;
  font-size: 12px;
  font-weight: 500;
  background-color: ${props => props.bgColor};
  color: ${props => props.color};
  font-family: 'San Francisco', sans-serif;
`;

const EmptyState = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  flex: 1;
  color: #64748B;
  font-size: 14px;
`;

const OrderPerformanceBreakdownWidget = ({ data }) => {
  const [selectedBreakdown, setSelectedBreakdown] = useState('by_job_category');
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const breakdownOptions = [
    { value: 'by_job_category', label: 'Job Category' },
    { value: 'by_client', label: 'Client' },
    { value: 'by_cost_center', label: 'Cost Center' }
  ];

  // Parse the JSON string from API response
  const parsedBreakdowns = useMemo(() => {
    try {
      if (!data || !data.length) return null;
      const rawData = data[0]?.["Order Breakdowns"];
      if (!rawData) return null;
      return JSON.parse(rawData);
    } catch (error) {
      console.error("Error parsing breakdown data:", error);
      return null;
    }
  }, [data]);

  const breakdownData = useMemo(() => {
    if (!parsedBreakdowns) return [];
    return parsedBreakdowns[selectedBreakdown] || [];
  }, [parsedBreakdowns, selectedBreakdown]);

  const getRiskBadgeStyle = (riskPct) => {
    const percentage = riskPct * 100;
    
    if(percentage <= 80) {
      return {
        bgColor: "#E8F5E9",
        color:"#388E3C"
      }
    }
    else if (percentage > 80) {
      return {
        bgColor: "#FFF3E0",
        color:"#F57C00"
      }
    }
    // if (percentage <= 20) {
    //   return { bgColor: '#D1FAE5', color: '#065F46' };
    // } else if (percentage <= 40) {
    //   return { bgColor: '#D1FAE5', color: '#16A34A' };
    // } else if (percentage <= 60) {
    //   return { bgColor: '#FED7AA', color: '#EA580C' };
    // } else if (percentage <= 80) {
    //   return { bgColor: '#FED7AA', color: '#C2410C' };
    // } else {
    //   return { bgColor: '#FEE2E2', color: '#DC2626' };
    // }
  };

  const getColumnName = () => {
    switch (selectedBreakdown) {
      case 'by_job_category':
        return 'Job category';
      case 'by_client':
        return 'Client';
      case 'by_cost_center':
        return 'Cost Center';
      default:
        return 'Category';
    }
  };

  const getRowValue = (row) => {
    if (selectedBreakdown === 'by_job_category') return row.job_category;
    if (selectedBreakdown === 'by_client') return row.client;
    if (selectedBreakdown === 'by_cost_center') return row.cost_center;
    return '';
  };

  if (!parsedBreakdowns) {
    return (
      <WidgetContainer>
        <Header>
          <Title>Order performance breakdown by</Title>
        </Header>
        <EmptyState>No data available</EmptyState>
      </WidgetContainer>
    );
  }

  return (
    <WidgetContainer>
      <Header>
        <Title>Order performance breakdown by</Title>
        <DropdownContainer>
          <DropdownButton onClick={() => setDropdownOpen(!dropdownOpen)}>
            <span>{breakdownOptions.find(opt => opt.value === selectedBreakdown)?.label}</span>
            <Icon name="arrow-down-solid" width={10} height={10} />
          </DropdownButton>
          {dropdownOpen && (
            <DropdownMenu>
              {breakdownOptions.map(option => (
                <DropdownOption
                  key={option.value}
                  className={selectedBreakdown === option.value ? 'active' : ''}
                  onClick={() => {
                    setSelectedBreakdown(option.value);
                    setDropdownOpen(false);
                  }}
                >
                  {option.label}
                </DropdownOption>
              ))}
            </DropdownMenu>
          )}
        </DropdownContainer>
      </Header>
      <TableContainer>
        <Table>
          <Thead>
            <Tr>
              <Th>{getColumnName()}</Th>
              <Th>Orders count</Th>
              <Th>Avg TTF</Th>
              <Th>Avg fill prob</Th>
              <Th>High risk</Th>
            </Tr>
          </Thead>
          <Tbody>
            {breakdownData.map((row, index) => {
              const riskStyle = getRiskBadgeStyle(row.high_risk_pct);
              
              return (
                <Tr key={index}>
                  <Td>
                    <CategoryName>{getRowValue(row)}</CategoryName>
                  </Td>
                  <Td>{row.job_count}</Td>
                  <Td>{Math.round(row.avg_ttf)} days</Td>
                  <Td>{parseFloat((row.avg_fill_probability * 100)?.toFixed(1))}%</Td>
                  <Td>
                    <RiskBadge bgColor={riskStyle.bgColor} color={riskStyle.color}>
                      {(row.high_risk_pct * 100)?.toFixed(1)}%
                    </RiskBadge>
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

export default OrderPerformanceBreakdownWidget;