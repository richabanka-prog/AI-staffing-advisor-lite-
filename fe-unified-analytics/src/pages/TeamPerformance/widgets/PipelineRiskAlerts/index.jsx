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

const PipelineRiskAlerts = ({ data }) => {
  return (
    <Container>
      <Header>
        <Title text="Pipeline risk alerts" />
        <Description>
          {data.summary}
        </Description>
      </Header>

      <Table>
        <TableHeader>
          {data.columns.map((column, index) => (
            <TableHeaderCell key={index}>{column}</TableHeaderCell>
          ))}
        </TableHeader>

        {data.data.map((row, index) => (
          <TableRow key={index}>
            <DepartmentCell>{row.department}</DepartmentCell>
            <RiskBadge>{row.roles_at_risk} roles</RiskBadge>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <ProgressBarContainer>
                <ProgressBar value={row.average_pipeline_fill} />
              </ProgressBarContainer>
              <ProgressValue>{row.average_pipeline_fill}%</ProgressValue>
            </div>
            <IssueCell>{row.top_issue}</IssueCell>
          </TableRow>
        ))}
      </Table>
    </Container>
  );
};

export default PipelineRiskAlerts; 