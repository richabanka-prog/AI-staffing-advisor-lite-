import React, { useState, useMemo } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import {
  buildWorkforcePlanningUrl,
  WFP_TABLE_TABS,
} from "../../../../pages/PredictiveAnalytics/pages/Overview/redirectHelpers";
import { SCROLL_TARGETS } from "../../../../pages/PredictiveAnalytics/pages/Analytics/scrollTargets";
import {
  RedeploymentRadarContainer,
  HeaderSection,
  HeaderTopRow,
  WorkforcePlannerLink,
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
  ColumnValueCategory,
} from "./styles";

import WidgetEmptyState from "../../../../components/common/WidgetEmptyState";
import Icon from "../../../../components/common/Icon";
import LightTooltip from "../../../../pages/PredictiveAnalytics/components/LightTooltip";
import EmptyStateWithSVG from "../../../../pages/PredictiveAnalytics/components/EmptyStateWithSVG";

// Helper function to format date from YYYY-MM-DD to MM/DD/YYYY
const formatDate = (dateString) => {
  if (!dateString) return "N/A";
  try {
    const date = new Date(dateString);
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    const year = date.getFullYear();
    return `${month}/${day}/${year}`;
  } catch (error) {
    return dateString;
  }
};

// Helper function to get title attribute for tooltip (only if value exists and is not 'N/A')
const getTooltipTitle = (value) => {
  if (!value || value === "N/A" || value.trim() === "") {
    return "";
  }
  return value;
};

const TABS = {
  REDEPLOYMENT: "redeployment",
  ASSIGNMENT_END: "assignment_end",
};

const RedeploymentRadarWidget = ({ data, config }) => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const handleWorkforcePlannerClick = () => {
    navigate(
      buildWorkforcePlanningUrl({
        baseSearchParams: searchParams,
        tableTab: WFP_TABLE_TABS.REDEPLOYMENT,
        highlight: SCROLL_TARGETS.WORKFORCE_RECRUITER_TABLE,
      })
    );
  };
  const [activeTab, setActiveTab] = useState(TABS.REDEPLOYMENT);

  // Parse and transform API data for Redeployment
  const redeploymentData = useMemo(() => {
    const apiData = data?.redeployment;
    if (!apiData || !Array.isArray(apiData) || apiData.length === 0) {
      return [];
    }

    try {
      // The API response is an array with an object containing "Redeployment Opportunities" key
      const responseObj = apiData[0];
      const jsonString = responseObj?.["Redeployment Opportunities"];

      if (!jsonString) {
        return [];
      }

      // Parse the JSON string
      const parsedData = JSON.parse(jsonString);

      if (!Array.isArray(parsedData)) {
        return [];
      }

      // Transform API data structure to component's expected structure
      return parsedData.map((item, index) => ({
        id: item.candidate_id || index + 1,
        employeeName: item.candidate_name || "N/A",
        endDate: formatDate(item.assignment_end_date),
        daysLeft: item.days_until_end || 0,
        currentRole: {
          title: item.current_role?.job_title || "N/A",
          category: item.current_role?.job_category || "N/A",
          client: item.current_role?.client || "N/A",
          recruiter: item.current_role?.recruiter_name || "N/A",
        },
        suggestedReassignment: {
          title: item.top_match?.job_title || "N/A",
          category: item.top_match?.job_category || "N/A",
          client: item.top_match?.client || "N/A",
          reallocateTo: item.top_match?.recruiter_name || "N/A",
        },
      }));
    } catch (error) {
      console.error("Error parsing redeployment data:", error);
      return [];
    }
  }, [data]);

  // Parse and transform API data for Assignment End Tracker
  const assignmentEndData = useMemo(() => {
    const apiData = data?.assignmentEnd;
    if (!apiData || !Array.isArray(apiData) || apiData.length === 0) {
      return [];
    }

    try {
      // The API response is an array with an object containing "Assignment End Tracker" or "Redeployment Opportunities" key
      const responseObj = apiData[0];
      const jsonString =
        responseObj?.["Assignment End Tracker"] || responseObj?.["Redeployment Opportunities"];

      if (!jsonString) {
        return [];
      }

      // Parse the JSON string
      const parsedData = JSON.parse(jsonString);

      if (!Array.isArray(parsedData)) {
        return [];
      }

      // Transform API data structure to component's expected structure
      return parsedData.map((item, index) => ({
        id: item.candidate_id || index + 1,
        employeeName: item.candidate_name || "N/A",
        jobCategory: item.current_role?.job_category || "N/A",
        endDate: formatDate(item.assignment_end_date),
        daysLeft: item.days_until_end || 0,
        currentRole: {
          title: item.current_role?.job_title || "N/A",
          client: item.current_role?.client || "N/A",
        },
        recruiter: item.current_role?.recruiter_name || "N/A",
      }));
    } catch (error) {
      console.error("Error parsing assignment end data:", error);
      return [];
    }
  }, [data]);

  const renderRedeploymentTab = () => {
    if (!redeploymentData?.length) {
      return (
        <EmptyStateContainer>
          <EmptyStateWithSVG />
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
                  <LightTooltip
                    title={getTooltipTitle(item.currentRole?.title)}
                    placement="bottom"
                    arrow
                  >
                    <RoleTitle>{item.currentRole?.title || "N/A"}</RoleTitle>
                  </LightTooltip>
                  <RoleMeta>
                    <LightTooltip
                      title={getTooltipTitle(item.currentRole?.category)}
                      placement="bottom"
                      arrow
                    >
                      <RoleMetaText>{item.currentRole?.category || "N/A"}</RoleMetaText>
                    </LightTooltip>
                    <Separator />
                    <LightTooltip
                      title={getTooltipTitle(item.currentRole?.client)}
                      placement="bottom"
                      arrow
                    >
                      <RoleMetaText>{item.currentRole?.client || "N/A"}</RoleMetaText>
                    </LightTooltip>
                  </RoleMeta>
                </RoleInfo>
                <RecruiterLabel>
                  Recruiter : <RecruiterInfo>{item.currentRole?.recruiter || "N/A"}</RecruiterInfo>
                </RecruiterLabel>
              </SectionContainer>
              <ArrowIconContainer>
                <Icon
                  name="arrow-full-right"
                  width={16}
                  height={16}
                  style={{ filter: "brightness(0)" }}
                />
              </ArrowIconContainer>
              <SectionContainer>
                <RoleInfo>
                  <RoleLabel>Suggested Re-assignment</RoleLabel>
                  <LightTooltip
                    title={getTooltipTitle(item.suggestedReassignment?.title)}
                    placement="bottom"
                    arrow
                  >
                    <RoleTitle>{item.suggestedReassignment?.title || "N/A"}</RoleTitle>
                  </LightTooltip>
                  <RoleMeta>
                    <LightTooltip
                      title={getTooltipTitle(item.suggestedReassignment?.category)}
                      placement="bottom"
                      arrow
                    >
                      <RoleMetaText>{item.suggestedReassignment?.category || "N/A"}</RoleMetaText>
                    </LightTooltip>
                    <Separator />
                    <LightTooltip
                      title={getTooltipTitle(item.suggestedReassignment?.client)}
                      placement="bottom"
                      arrow
                    >
                      <RoleMetaText>{item.suggestedReassignment?.client || "N/A"}</RoleMetaText>
                    </LightTooltip>
                  </RoleMeta>
                </RoleInfo>
                <div style={{ display: "flex", alignItems: "center", gap: "4px" }}>
                  <RecruiterLabel>Reallocate to :</RecruiterLabel>
                  <LightTooltip
                    title={getTooltipTitle(item.suggestedReassignment?.reallocateTo)}
                    placement="bottom"
                    arrow
                  >
                    <RecruiterInfo>
                      {item.suggestedReassignment?.reallocateTo || "N/A"}
                    </RecruiterInfo>
                  </LightTooltip>
                </div>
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
          <EmptyStateWithSVG />
        </EmptyStateContainer>
      );
    }

    return (
      <AssignmentEndList>
        <AssignmentEndHeader>
          <NameColumn>
            <div style={{ height: "20px" }}></div>
          </NameColumn>
          <RightColumnsContainer>
            <CategoryColumn>
              <HeaderColumnLabel>Order Category</HeaderColumnLabel>
            </CategoryColumn>
            <DateColumn>
              <HeaderColumnLabel>End Date</HeaderColumnLabel>
            </DateColumn>
            <DaysLeftColumn>
              <div style={{ height: "20px" }}></div>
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
                  <LightTooltip title={getTooltipTitle(item.jobCategory)} placement="top" arrow>
                    <ColumnValueCategory>{item.jobCategory}</ColumnValueCategory>
                  </LightTooltip>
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
                {item.currentRole?.title || "N/A"}{" "}
                <CurrentRoleClient>@&nbsp;{item.currentRole?.client || "N/A"}</CurrentRoleClient>
              </CurrentRoleTitle>
              <RecruiterLabel>
                From Recruiter{" "}
                <RecruiterInfo title={getTooltipTitle(item.recruiter)}>
                  {item.recruiter || "N/A"}
                </RecruiterInfo>
              </RecruiterLabel>
            </AssignmentEndDetails>
          </AssignmentEndCard>
        ))}
      </AssignmentEndList>
    );
  };

  return (
    <RedeploymentRadarContainer>
      <HeaderSection>
        <HeaderTopRow>
          <Title>Redeployment Radar & Assignment End</Title>
          <WorkforcePlannerLink onClick={handleWorkforcePlannerClick}>
            Workforce planner
            <ArrowRight size={14} />
          </WorkforcePlannerLink>
        </HeaderTopRow>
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
        {activeTab === TABS.REDEPLOYMENT ? renderRedeploymentTab() : renderAssignmentEndTab()}
      </ContentArea>
    </RedeploymentRadarContainer>
  );
};

export default RedeploymentRadarWidget;
