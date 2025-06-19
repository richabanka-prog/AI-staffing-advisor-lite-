import React from 'react';

import {
  Container,
  Header,
  Description,
  Table,
  TableHeader,
  TableHeaderCell,
  TableRow,
  DepartmentCell,
  RiskBadge,
  ProgressBarContainer,
  ProgressBar,
  ProgressValue,
  IssueCell,
} from './styles';

import Title from '../../../../components/common/Title';

const data = [
  {
    department: 'Medical Technologists',
    rolesAtRisk: 5,
    pipelineFill: 45,
    issues: 'Low outreach volume + limited candidate pool for senior roles',
  },
  {
    department: 'Nursing',
    rolesAtRisk: 3,
    pipelineFill: 42,
    issues: 'Night shift positions + high competition from other hospitals',
  },
  {
    department: 'Pharmacy',
    rolesAtRisk: 3,
    pipelineFill: 38,
    issues: 'Specialized certifications required + limited local talent',
  },
  {
    department: 'Physicians',
    rolesAtRisk: 2,
    pipelineFill: 35,
    issues: 'High competition from retail chains + salary expectations',
  },
];

const PipelineRiskAlerts = () => {
  return (
    <Container>
      <Header>
        <Title text="Pipeline risk alerts" />
        <Description>
          Departments with high-risk roles that may miss pipeline targets.
        </Description>
      </Header>

      <Table>
        <TableHeader>
          <TableHeaderCell>Department</TableHeaderCell>
          <TableHeaderCell>No. of roles at risk</TableHeaderCell>
          <TableHeaderCell>Average pipeline fill</TableHeaderCell>
          <TableHeaderCell>Top issues</TableHeaderCell>
        </TableHeader>

        {data.map((row, index) => (
          <TableRow key={index}>
            <DepartmentCell>{row.department}</DepartmentCell>
            <RiskBadge>{row.rolesAtRisk} roles</RiskBadge>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <ProgressBarContainer>
                <ProgressBar value={row.pipelineFill} />
              </ProgressBarContainer>
              <ProgressValue>{row.pipelineFill}%</ProgressValue>
            </div>
            <IssueCell>{row.issues}</IssueCell>
          </TableRow>
        ))}
      </Table>
    </Container>
  );
};

export default PipelineRiskAlerts; 