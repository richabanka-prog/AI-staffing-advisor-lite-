import React, { useState, useMemo } from "react";
import {
  RedeploymentRadarContainer,
  HeaderSection,
  Title,
  Subtitle,
  TabsContainer,
  Tab,
  ContentArea,
  RedeploymentList,
  RedeploymentCard,
  CardHeader,
  EmployeeName,
  CardHeaderRight,
  EndDateContainer,
  EndDateLabel,
  EndDateValue,
  DaysLeft,
  CardDetails,
  SectionContainer,
  RoleInfo,
  RoleLabel,
  RoleTitle,
  RoleMeta,
  RoleMetaText,
  Separator,
  RecruiterInfo,
  RecruiterLabel,
  ArrowIconContainer,
  AssignmentEndHeader,
  HeaderColumn,
  HeaderColumnLabel,
  AssignmentEndList,
  AssignmentEndCard,
  AssignmentEndRow,
  NameColumn,
  RightColumnsContainer,
  CategoryColumn,
  DateColumn,
  DaysLeftColumn,
  ColumnValue,
  AssignmentEndDetails,
  CurrentRoleTitle,
  CurrentRoleClient,
  EmptyStateContainer,
} from "./styles";

import WidgetEmptyState from "../../../../components/common/WidgetEmptyState";
import Icon from "../../../../components/common/Icon";

// Dummy data for Redeployment
const DUMMY_REDEPLOYMENT_DATA = [
  {
    id: 1,
    employeeName: "John Smith",
    endDate: "12/12/2025",
    daysLeft: 1,
    currentRole: {
      title: "Production Operator",
      category: "Manufacturing",
      client: "Tech Corp",
      recruiter: "Smita Patel",
    },
    suggestedReassignment: {
      title: "Manufacturing Technician",
      category: "Assembler",
      client: "Innovate Solutions",
      reallocateTo: "Rajesh Bedi",
    },
  },
  {
    id: 2,
    employeeName: "John Smith",
    endDate: "12/12/2025",
    daysLeft: 5,
    currentRole: {
      title: "Production Operator",
      category: "Production",
      client: "Tech Corp",
      recruiter: "Smita Patel",
    },
    suggestedReassignment: {
      title: "Manufacturing Technician",
      category: "Manufacturing",
      client: "Innovate Solutions",
      reallocateTo: "Rajesh Bedi",
    },
  },
  {
    id: 3,
    employeeName: "John Smith",
    endDate: "12/12/2025",
    daysLeft: 7,
    currentRole: {
      title: "Assembly Line Worker",
      category: "Fabrication",
      client: "Tech Corp",
      recruiter: "Smita Patel",
    },
    suggestedReassignment: {
      title: "Assembly Line Worker",
      category: "Fabrication",
      client: "Innovate Solutions",
      reallocateTo: "Rajesh Bedi",
    },
  },
  {
    id: 4,
    employeeName: "Emily Johnson",
    endDate: "12/12/2025",
    daysLeft: 15,
    currentRole: {
      title: "Quality Assurance Specialist",
      category: "Quality Control",
      client: "Tech Corp",
      recruiter: "Alex Thompson",
    },
    suggestedReassignment: {
      title: "Quality Assurance Engineer",
      category: "Quality Control",
      client: "Innovate Solutions",
      reallocateTo: "Priya Verma",
    },
  },
  {
    id: 5,
    employeeName: "Michael Lee",
    endDate: "12/12/2025",
    daysLeft: 30,
    currentRole: {
      title: "Logistics Coordinator",
      category: "Logistics",
      client: "Tech Corp",
      recruiter: "Sara Mitchell",
    },
    suggestedReassignment: {
      title: "Supply Chain Analyst",
      category: "Logistics",
      client: "Innovate Solutions",
      reallocateTo: "Amir Khan",
    },
  },
];

// Dummy data for Assignment End Tracker
const DUMMY_ASSIGNMENT_END_DATA = [
  {
    id: 1,
    employeeName: "John Smith",
    jobCategory: "Manufacturing",
    endDate: "12/12/2025",
    daysLeft: 1,
    currentRole: {
      title: "Production Operator",
      client: "Tech Corp",
    },
    recruiter: "Smita Patel",
  },
  {
    id: 2,
    employeeName: "Alex Johnson",
    jobCategory: "Manufacturing",
    endDate: "12/12/2025",
    daysLeft: 1,
    currentRole: {
      title: "Production Operator",
      client: "Tech Corp",
    },
    recruiter: "Smita Patel",
  },
  {
    id: 3,
    employeeName: "Emily Davis",
    jobCategory: "Manufacturing",
    endDate: "12/12/2025",
    daysLeft: 1,
    currentRole: {
      title: "Production Operator",
      client: "Tech Corp",
    },
    recruiter: "Smita Patel",
  },
  {
    id: 4,
    employeeName: "Michael Brown",
    jobCategory: "Manufacturing",
    endDate: "12/12/2025",
    daysLeft: 1,
    currentRole: {
      title: "Production Operator",
      client: "Tech Corp",
    },
    recruiter: "Smita Patel",
  },
];

const TABS = {
  REDEPLOYMENT: "redeployment",
  ASSIGNMENT_END: "assignment_end",
};

const RedeploymentRadarWidget = ({ data, config }) => {
  const [activeTab, setActiveTab] = useState(TABS.REDEPLOYMENT);

  // Use dummy data if no data provided
  const redeploymentData = useMemo(() => {
    const apiData = data?.redeployment;
    // If apiData is empty array or undefined, use dummy data
    if (!apiData || (Array.isArray(apiData) && apiData.length === 0)) {
      return DUMMY_REDEPLOYMENT_DATA;
    }
    // Filter out items that don't have the required structure
    const validData = apiData.filter(item => 
      item && 
      item.currentRole && 
      item.suggestedReassignment &&
      item.currentRole.title &&
      item.suggestedReassignment.title
    );
    // If after filtering we have no valid items, use dummy data
    return validData.length > 0 ? validData : DUMMY_REDEPLOYMENT_DATA;
  }, [data]);

  const assignmentEndData = useMemo(() => {
    const apiData = data?.assignmentEnd;
    // If apiData is empty array or undefined, use dummy data
    if (!apiData || (Array.isArray(apiData) && apiData.length === 0)) {
      return DUMMY_ASSIGNMENT_END_DATA;
    }
    // Filter out items that don't have the required structure
    const validData = apiData.filter(item => 
      item && 
      item.currentRole &&
      item.currentRole.title
    );
    // If after filtering we have no valid items, use dummy data
    return validData.length > 0 ? validData : DUMMY_ASSIGNMENT_END_DATA;
  }, [data]);

  const renderRedeploymentTab = () => {
    if (!redeploymentData?.length) {
      return (
        <EmptyStateContainer>
          <WidgetEmptyState />
        </EmptyStateContainer>
      );
    }

    return (
      <RedeploymentList>
        {redeploymentData.map((item) => (
          <RedeploymentCard key={item.id}>
            <CardHeader>
              <EmployeeName>{item.employeeName}</EmployeeName>
              <CardHeaderRight>
                <EndDateContainer>
                  <EndDateLabel>End Date : </EndDateLabel>
                  <EndDateValue>{item.endDate}</EndDateValue>
                </EndDateContainer>
                <DaysLeft urgent={item.daysLeft <= 7}>
                  {item.daysLeft} day{item.daysLeft !== 1 ? "s" : ""} left
                </DaysLeft>
              </CardHeaderRight>
            </CardHeader>
            <CardDetails>
              <SectionContainer>
                <RoleInfo>
                  <RoleLabel>Current Role</RoleLabel>
                  <RoleTitle>{item.currentRole?.title || 'N/A'}</RoleTitle>
                  <RoleMeta>
                    <RoleMetaText>{item.currentRole?.category || 'N/A'}</RoleMetaText>
                    <Separator />
                    <RoleMetaText>{item.currentRole?.client || 'N/A'}</RoleMetaText>
                  </RoleMeta>
                </RoleInfo>
                <RecruiterLabel>Recruiter : <RecruiterInfo>{item.currentRole?.recruiter || 'N/A'}</RecruiterInfo></RecruiterLabel>
              </SectionContainer>
              <ArrowIconContainer>
                <Icon name="arrow-right" width={24} height={24} />
              </ArrowIconContainer>
              <SectionContainer>
                <RoleInfo>
                  <RoleLabel>Suggested Re-assignment</RoleLabel>
                  <RoleTitle>{item.suggestedReassignment?.title || 'N/A'}</RoleTitle>
                  <RoleMeta>
                    <RoleMetaText>{item.suggestedReassignment?.category || 'N/A'}</RoleMetaText>
                    <Separator />
                    <RoleMetaText>{item.suggestedReassignment?.client || 'N/A'}</RoleMetaText>
                  </RoleMeta>
                </RoleInfo>
                <RecruiterLabel>Reallocate to : <RecruiterInfo>{item.suggestedReassignment?.reallocateTo || 'N/A'}</RecruiterInfo></RecruiterLabel>
              </SectionContainer>
            </CardDetails>
          </RedeploymentCard>
        ))}
      </RedeploymentList>
    );
  };

  const renderAssignmentEndTab = () => {
    if (!assignmentEndData?.length) {
      return (
        <EmptyStateContainer>
          <WidgetEmptyState />
        </EmptyStateContainer>
      );
    }

    return (
      <AssignmentEndList>
        <AssignmentEndHeader>
          <NameColumn>
            <div style={{ height: '20px' }}></div>
          </NameColumn>
          <RightColumnsContainer>
            <CategoryColumn>
              <HeaderColumnLabel>Job Category</HeaderColumnLabel>
            </CategoryColumn>
            <DateColumn>
              <HeaderColumnLabel>End Date</HeaderColumnLabel>
            </DateColumn>
            <DaysLeftColumn>
              <div style={{ height: '20px' }}></div>
            </DaysLeftColumn>
          </RightColumnsContainer>
        </AssignmentEndHeader>
        {assignmentEndData.map((item) => (
          <AssignmentEndCard key={item.id}>
            <AssignmentEndRow>
              <NameColumn>
                <ColumnValue color="#1A202C" fontSize="16px" fontWeight="500" lineHeight="24px">
                  {item.employeeName}
                </ColumnValue>
              </NameColumn>
              <RightColumnsContainer>
                <CategoryColumn>
                  <ColumnValue>{item.jobCategory}</ColumnValue>
                </CategoryColumn>
                <DateColumn>
                  <ColumnValue>{item.endDate}</ColumnValue>
                </DateColumn>
                <DaysLeftColumn>
                  <DaysLeft urgent={item.daysLeft <= 7}>
                    {item.daysLeft} day{item.daysLeft !== 1 ? "s" : ""} left
                  </DaysLeft>
                </DaysLeftColumn>
              </RightColumnsContainer>
            </AssignmentEndRow>
            <AssignmentEndDetails>
              <RoleLabel>Current Role</RoleLabel>
              <CurrentRoleTitle>
                {item.currentRole?.title || 'N/A'} <CurrentRoleClient>@{item.currentRole?.client || 'N/A'}</CurrentRoleClient>
              </CurrentRoleTitle>
              <RecruiterLabel>From Recruiter <RecruiterInfo>{item.recruiter || 'N/A'}</RecruiterInfo></RecruiterLabel>
            </AssignmentEndDetails>
          </AssignmentEndCard>
        ))}
      </AssignmentEndList>
    );
  };

  return (
    <RedeploymentRadarContainer>
      <HeaderSection>
        <Title>Redeployment Radar & Assignment End</Title>
        <Subtitle>
          Upcoming assignment completions and redeployment opportunities in the next 30 days
        </Subtitle>
      </HeaderSection>
      <TabsContainer>
        <Tab
          active={activeTab === TABS.REDEPLOYMENT}
          onClick={() => setActiveTab(TABS.REDEPLOYMENT)}
        >
          Redeployment({redeploymentData?.length || 0})
        </Tab>
        <Tab
          active={activeTab === TABS.ASSIGNMENT_END}
          onClick={() => setActiveTab(TABS.ASSIGNMENT_END)}
        >
          Assignment End Tracker({assignmentEndData?.length || 0})
        </Tab>
      </TabsContainer>
      <ContentArea>
        {activeTab === TABS.REDEPLOYMENT
          ? renderRedeploymentTab()
          : renderAssignmentEndTab()}
      </ContentArea>
    </RedeploymentRadarContainer>
  );
};

export default RedeploymentRadarWidget;

