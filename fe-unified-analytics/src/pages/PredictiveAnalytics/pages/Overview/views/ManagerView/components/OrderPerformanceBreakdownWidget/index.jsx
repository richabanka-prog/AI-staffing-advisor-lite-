import React, { useState, useMemo } from "react";
import styled from "styled-components";
import Icon from "../../../../../../../../components/common/Icon";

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
  font-size: 14px;
  font-weight: 600;
  background-color: ${props => props.bgColor};
  color: ${props => props.color};
`;

const OrderPerformanceBreakdownWidget = ({ managerData }) => {
  const [selectedBreakdown, setSelectedBreakdown] = useState('job_category');
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const breakdownOptions = [
    { value: 'job_category', label: 'Job Category' },
    { value: 'client', label: 'Client' },
    { value: 'cost_center', label: 'Cost Center' }
  ];

  const breakdownData = useMemo(() => {
    const breakdowns = managerData?.breakdowns;
    if (!breakdowns) return [];

    switch (selectedBreakdown) {
      case 'job_category':
        return breakdowns.by_job_category || [];
      case 'client':
        return breakdowns.by_client || [];
      case 'cost_center':
        return breakdowns.by_cost_center || [];
      default:
        return [];
    }
  }, [managerData, selectedBreakdown]);

  const getRiskBadgeStyle = (riskPct) => {
    const percentage = riskPct * 100;
    
    if (percentage <= 20) {
      return { bgColor: '#D1FAE5', color: '#065F46' }; // Dark green
    } else if (percentage <= 40) {
      return { bgColor: '#D1FAE5', color: '#16A34A' }; // Light green
    } else if (percentage <= 60) {
      return { bgColor: '#FED7AA', color: '#EA580C' }; // Orange
    } else if (percentage <= 80) {
      return { bgColor: '#FED7AA', color: '#C2410C' }; // Darker orange
    } else {
      return { bgColor: '#FEE2E2', color: '#DC2626' }; // Red
    }
  };

  const getColumnName = () => {
    switch (selectedBreakdown) {
      case 'job_category':
        return 'Job category';
      case 'client':
        return 'Client';
      case 'cost_center':
        return 'Cost Center';
      default:
        return 'Category';
    }
  };

  const getRowValue = (row) => {
    if (selectedBreakdown === 'job_category') return row.job_category;
    if (selectedBreakdown === 'client') return row.client;
    if (selectedBreakdown === 'cost_center') return row.cost_center;
    return '';
  };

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
              <Th>Job count</Th>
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
                  <Td>{(row.avg_fill_probability * 100).toFixed(1)}%</Td>
                  <Td>
                    <RiskBadge bgColor={riskStyle.bgColor} color={riskStyle.color}>
                      {(row.high_risk_pct * 100).toFixed(1)}%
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

